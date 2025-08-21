import React, { Fragment, useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import format from "date-fns/format";
import parseISO from "date-fns/parseISO";

import { Container } from "@mui/material";
import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import Grid from "@mui/material/Grid";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Paper from "@mui/material/Paper";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import { API_URL } from "@/config";
import {
  Backbutton,
  generateChip_terminal,
  get_Logs,
  get_Terminal,
  updateTerminal,
} from "@/lib/api";
import { useSocket } from "@/lib/util";
import { Locations, Logs, Terminal } from "@/types";

import Accordion from "../Accordion";
import BaseLayout from "../BaseLayout";

import styles from "./Terminalview.module.scss";

import type { PatchData } from "@/lib/api/terminals";

const Terminalview = () => {
  const socket = useSocket();
  const [editIcon, seteditIcon] = useState(false);
  const queryClient = useQueryClient();
  const { tid } = useParams<{ tid: string }>();
  const { data: terminalData } = useQuery({
    queryKey: ["terminals", tid],
    queryFn: async ({ signal }) => {
      return await get_Terminal<Terminal>(
        API_URL as string,
        tid as string,
        signal as AbortSignal
      );
    },
    cacheTime: 1000 * 60 * 5,
  });

  const today = new Date();
  const todayDate = format(today, "yyyy-MM-dd");

  const { data: logsData } = useQuery({
    queryKey: ["logs", tid, todayDate],
    queryFn: async ({ signal }) => {
      return await get_Logs<Logs>(
        API_URL as string,
        tid as string,
        todayDate as string,
        signal as AbortSignal
      );
    },
  });

  const [terminalStatus, setTerminalStatus] = useState("");
  const [log, setLog] = useState<
    Array<{ message: string; timestamp: string; task_id: string }>
  >([]);

  useEffect(() => {
    if (terminalData?.status) {
      setTerminalStatus(terminalData?.status);
    }

    socket?.on("status", (data) => {
      if (data.tid === tid) {
        setTerminalStatus(data.message);
        queryClient.invalidateQueries(["terminals", tid]);
      }
    });

    socket?.on("p_start", (data) => {
      if (data.tid === tid) {
        setTerminalStatus("busy");
      }
    });

    socket?.on("p_complete", (data) => {
      if (data.tid === tid) {
        setTerminalStatus("online");
      }
    });

    socket?.on("printlog", (data) => {
      if (data.tid === tid) {
        setLog((prevLogs) => [
          ...prevLogs,
          {
            message: data.message,
            timestamp: data.created_timestamp,
            task_id: data.task_id,
          },
        ]);
      }
    });
    const fetchedLogs = logsData?.logs
      ? logsData.logs.map((log) => ({
          message: log.message,
          timestamp: log.created_timestamp,
          task_id: log.task_id,
        }))
      : [];
    setLog(fetchedLogs || []);

    return () => {
      socket?.off("status");
      socket?.off("printlog");
    };
  }, [tid, logsData]);

  const [formData, setFormData] = useState({
    name: terminalData?.name,
    number: terminalData?.number,
    mgmt_ip: terminalData?.mgmt_ip,
    product_model: terminalData?.product_model,
    location: terminalData?.location,
    rack: terminalData?.rack,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSelect = (event: SelectChangeEvent) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      const changedFields: any = {};
      if (formData.name) {
        if (formData.name !== terminalData?.name) {
          changedFields.name = formData.name;
        }
      }

      if (formData.number) {
        if (formData.number !== terminalData?.number) {
          changedFields.number = formData.number;
        }
      }

      if (formData.mgmt_ip) {
        if (formData.mgmt_ip !== terminalData?.mgmt_ip) {
          changedFields.mgmt_ip = formData.mgmt_ip;
        }
      }

      if (formData.location) {
        if (formData.location !== terminalData?.location) {
          changedFields.location = formData.location;
        }
      }

      if (formData.product_model) {
        if (formData.product_model !== terminalData?.product_model) {
          changedFields.product_model = formData.product_model;
        }
      }

      if (formData.rack) {
        if (formData.rack !== terminalData?.rack) {
          changedFields.rack = formData.rack;
        }
      }

      if (Object.keys(changedFields).length === 0) {
        seteditIcon(false);
        return;
      }
      const payload: Array<PatchData> = Object.keys(changedFields).map(
        (key) => ({
          op: "replace",
          path: `/${key}`,
          value: changedFields[key],
        })
      );

      const updatedTerminal = await updateTerminal(
        tid as string,
        payload as Array<PatchData>
      );
      window.alert(`Terminal updated successfully`);
      setFormData(updatedTerminal);
      seteditIcon(false);
    } catch (error) {
      console.error("Error updating terminal:", error);
      const errorMessage = (error as Error).message;
      window.alert(`Server Error: ${errorMessage}`);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: terminalData?.name,
      number: terminalData?.number,
      mgmt_ip: terminalData?.mgmt_ip,
      product_model: terminalData?.product_model,
      location: terminalData?.location,
      rack: terminalData?.rack,
    });
  };

  const formattedDate = (date: string) => {
    const dateTime = parseISO(date);
    const localDateTime = format(dateTime, "MMM d, yyyy 'at' h:mm a");
    return localDateTime;
  };

  const logEntries = logsData?.logs?.map((logMessage) => logMessage.message);
  const cidOccurrences = new Set<string>();

  logEntries?.forEach((entry) => {
    if (entry.includes('"cid":')) {
      try {
        const logObj = JSON.parse(entry);
        if (logObj.cid) {
          cidOccurrences.add(logObj.cid);
        }
      } catch (error) {
        // If there's a parsing error, we can log or handle it as needed
        console.error("Error parsing JSON:", error);
      }
    }
  });

  // The size of the Set will give you the number of unique cid values
  const cidCount = cidOccurrences.size;
  console.log(cidCount);

  console.log(
    "Dates",
    log.map((eachLog) => eachLog.timestamp)
  );

  return (
    <div>
      <BaseLayout>
        <Container className={styles.containerWidth}>
          <div className={styles.buttonElement}>
            <Backbutton />
          </div>
          <br></br>
          <Box className={styles.tableHeading}>
            <Typography variant="h5">
              {terminalData?.number}&nbsp;&nbsp;
              {generateChip_terminal(terminalStatus)}
            </Typography>
          </Box>
          <Grid container spacing={2}>
            <Grid item xs={9}>
              <Paper
                elevation={6}
                sx={{
                  borderStyle: "outset",
                  paddingLeft: "25px",
                  paddingRight: "25px",
                  paddingBottom: "25px",
                  paddingTop: "10px",
                  justifyContent: "center",
                }}
              >
                <Box className={styles.provisionHeading}>
                  <Typography variant="h6">Provision</Typography>
                </Box>
                {logsData?.logs ? (
                  <Box
                    className={styles.provisionContainer}
                    sx={{ borderStyle: "ridge" }}
                  >
                    {log?.map((logEntry, index) => {
                      const isNewTask =
                        index === 0 ||
                        logEntry.task_id !== log[index - 1].task_id;
                      return (
                        <Fragment key={index}>
                          {isNewTask && index !== 0 ? <br /> : null}
                          <Typography className={styles.provisionLog}>
                            {logEntry.message}
                          </Typography>
                        </Fragment>
                      );
                    })}
                  </Box>
                ) : (
                  // <Typography className={styles.provisionNotice}>
                  //   No provisioning process
                  // </Typography>
                  <Box
                    className={styles.provisionContainer}
                    sx={{ borderStyle: "ridge" }}
                  >
                    <Typography className={styles.provisionLog}>
                      Provisioning started - Detecting Model....<br/>
                      [2025-08-03]: Detecting Interface.<br/>
                      {"{\"event\": \"DEVICE_DETECTION\", \"ip\": \"192.168.1.1\", \"message\": \"Device detection success\", \"product\": \"Ubiquiti Networks Inc.\", \"timestamp\": \"2016-02-11T20:36:04.566811Z\"}"}<br/>
                      {"{\"event\": \"CHECK_CID_ON_CPEMS\", \"message\": \"cid doesn't exist on cpems.\", \"timestamp\": \"2016-02-11T20:36:07.119707Z\"}"}<br/>
                      {"{\"event\": \"MODEL_DETECTION\", \"ip\": \"192.168.1.1\", \"message\": \"Model detection fail\", \"model\": \"Unknown model\", \"product\": \"Ubiquiti Networks Inc.\", \"timestamp\": \"2016-02-11T20:36:07.120272Z\"}"}<br/>
                      SERVICE GROUP is MN
                    </Typography>
                  </Box>
                )}
              </Paper>
              <Accordion
                onSubmit={handleSave}
                onCancel={handleCancel}
                toggleEdit={editIcon}
              >
                {terminalData && (
                  <div>
                    <Stack
                      component="form"
                      spacing={0.5}
                      noValidate
                      autoComplete="off"
                      onSubmit={handleSave}
                    >
                      <TextField
                        label="Name"
                        fullWidth={true}
                        name="name"
                        className={styles.inputField}
                        sx={{ pb: "1em" }}
                        onChange={handleChange}
                        data-testid="name-textfield"
                        value={formData.name || terminalData.name}
                      />

                      <TextField
                        label="Terminal No."
                        fullWidth={true}
                        name="number"
                        className={styles.inputField}
                        sx={{ pb: "1em" }}
                        onChange={handleChange}
                        data-testid="name-textfield"
                        value={formData.number || terminalData.number}
                      />

                      <TextField
                        label="Terminal ID"
                        fullWidth={true}
                        sx={{ pb: "1em" }}
                        value={terminalData.tid}
                      />

                      <TextField
                        label="Mac"
                        fullWidth={true}
                        sx={{ pb: "1em" }}
                        value={terminalData.mac}
                      />

                      <TextField
                        label="IP"
                        name="mgmt_ip"
                        onChange={handleChange}
                        fullWidth={true}
                        sx={{ pb: "1em" }}
                        value={formData.mgmt_ip || terminalData.mgmt_ip}
                      />

                      <FormControl sx={{ m: 1, pb: "1em" }}>
                        <InputLabel id="demo-simple-select-label">
                          Product Model
                        </InputLabel>
                        <Select
                          labelId="demo-simple-select-label"
                          id="demo-simple-select"
                          name="product_model"
                          value={
                            formData.product_model || terminalData.product_model
                          }
                          label="Product Model"
                          onChange={handleSelect}
                        >
                          <MenuItem value="SC">SC</MenuItem>
                          <MenuItem value="TX320( 8G 64 G)">
                            TX320( 8G 64 G)
                          </MenuItem>
                        </Select>
                      </FormControl>
                      <FormControl sx={{ m: 1, pb: "1em" }}>
                        <InputLabel id="demo-simple-select-label">
                          Location
                        </InputLabel>
                        <Select
                          labelId="demo-simple-select-label"
                          id="demo-simple-select"
                          name="location"
                          value={formData.location || terminalData.location}
                          label="Location"
                          onChange={handleSelect}
                        >
                          <MenuItem value={Locations.HRPN}>HRPN</MenuItem>
                          <MenuItem value={Locations.MEPY}>MEPY</MenuItem>
                          <MenuItem value={Locations.MDY}>MDY</MenuItem>
                        </Select>
                      </FormControl>
                      <FormControl sx={{ m: 1, pb: "1em" }}>
                        <InputLabel id="demo-simple-select-label">
                          Rack
                        </InputLabel>
                        <Select
                          labelId="demo-simple-select-label"
                          id="demo-simple-select"
                          name="rack"
                          value={formData.rack || terminalData.rack}
                          label="Rack"
                          onChange={handleSelect}
                        >
                          <MenuItem value="1">1</MenuItem>
                          <MenuItem value="2">2</MenuItem>
                          <MenuItem value="3">3</MenuItem>
                          <MenuItem value="4">4</MenuItem>
                        </Select>
                      </FormControl>
                      <TextField
                        label="Created on"
                        name="created_on"
                        sx={{ pb: "1em" }}
                        fullWidth={true}
                        value={formattedDate(terminalData?.created_on)}
                      />
                      <TextField
                        label="Updated on"
                        name="updated_on"
                        fullWidth={true}
                        value={formattedDate(terminalData?.updated_on)}
                      />
                    </Stack>
                  </div>
                )}
              </Accordion>
            </Grid>
            <Grid item xs={false}>
              <Paper
                elevation={3}
                sx={{
                  paddingLeft: "10px",
                  paddingRight: "10px",
                  paddingBottom: "10px",
                  paddingTop: "10px",
                  backgroundColor: "#263c91",
                  color: "#ffffff",
                  fontWeight: "bold",
                }}
              >
                &nbsp;Provisioned Devices: {cidCount}
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </BaseLayout>
    </div>
  );
};

export { Terminalview };
