import { MouseEvent, useEffect, useState } from "react";

import { useQuery } from "@tanstack/react-query";

import Alert from "@mui/material/Alert";
import Autocomplete from "@mui/material/Autocomplete";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import TablePagination from "@mui/material/TablePagination";
import TextField from "@mui/material/TextField";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";

import BaseLayout from "@/components/BaseLayout";
import { API_URL, ROWS_PER_PAGE } from "@/config";
import { get, get_TaskReports } from "@/lib/api";
import { useSocket } from "@/lib/util";
import { Locations, TerminalStatus, TerminalsResponse } from "@/types";

import { Drawer } from "../Drawer";
import SearchBar from "../SearchBar";

import Table from "./Table";

import styles from "./terminallist.module.scss";

export type Report = {
  tid: string;
  status: string;
  created_timestamp: string;
};

const TerminalList = () => {
  const newSocket = useSocket();
  const [currentPage, setCurrentPage] = useState(0);
  const [searchTerm, setSearchTerm] = useState<string | null>(
    localStorage.getItem("searchedTerm") || null
  );
  const [totalTerminals, setTotalTerminals] = useState(0);
  const [showTerminals, setShowTerminals] = useState<
    TerminalsResponse["terminals"] | null
  >(null);

  const [selectedLocation, setSelectedLocation] = useState<string | null>(
    localStorage.getItem("selectedLocation") || null
  );
  const [selectedRack, setSelectedRack] = useState<string | null>(
    localStorage.getItem("selectedRack") || null
  );
  const [selectStatus, setSelectStatus] = useState<string | null>(
    localStorage.getItem("selectStatus") || null
  );

  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [socket, _] = useState(newSocket);
  const [reports, setReports] = useState<Array<Report>>([]);
  const [terminals, setTerminals] = useState<
    TerminalsResponse["terminals"] | null
  >(null);

  const { data, error: TerminalDataError } = useQuery({
    queryKey: [
      "terminals",
      currentPage,
      selectedLocation,
      selectedRack,
      ROWS_PER_PAGE,
    ],
    queryFn: async ({ signal }) => {
      const response = await get<TerminalsResponse>(
        `${API_URL}/terminals/?location=${selectedLocation}&rack=${selectedRack}&limit=50`,
        signal as AbortSignal
      );
      return response;
    },
  });

  const { data: ReportData } = useQuery({
    queryKey: ["task_reports"],
    queryFn: async ({ signal }) => {
      const response = await get_TaskReports<{ task_reports: Array<Report> }>(
        `${API_URL}`,
        signal as AbortSignal
      );
      return response.task_reports;
    },
  });
  console.log("report", ReportData);

  const severityLevel = (message: string): "success" | "error" => {
    if (message.includes("Connected")) return "success";
    return "error";
  };

  const serverBreak = "Server connection loss! Retrying...";
  const serverShutdown = "Server has shut down. Please try again later.";

  useEffect(() => {
    if (data?.terminals) {
      setTerminals(data.terminals);
    }
  }, [data]);

  useEffect(() => {
    if (ReportData) {
      setReports(ReportData);
    }
  }, [ReportData]);

  useEffect(() => {
    socket?.on("status", (data) => {
      handleStatusChange(data.tid, data.message);
    });

    socket?.on("p_start", (data) => {
      handleStatusChange(data.tid, data.message);
    });

    socket?.on("report", (data) => {
      handleReportChange(data.tid, data.message, data.created_timestamp);
    });

    socket?.on("p_endlogs", (data) => {
      handleStatusChange(data.tid, data.message);
    });

    socket?.on("p_complete", (data) => {
      handleStatusChange(data.tid, data.message);
    });

    socket?.on("disconnect", (reason) => {
      if (reason === "io server disconnect") {
        localStorage.setItem("disconnectAlert", serverShutdown);
        setAlertMessage(serverShutdown);
      } else {
        localStorage.setItem("disconnectAlert", serverBreak);
        setAlertMessage(serverBreak);
      }
    });

    socket?.on("connect", () => {
      const savedAlert = localStorage.getItem("disconnectAlert");

      if (savedAlert) {
        setAlertMessage("Connected to server!");
        localStorage.removeItem("disconnectAlert");

        const timer = setTimeout(() => {
          setAlertMessage(null);
        }, 1000);
        return () => clearTimeout(timer);
      }
    });

    return () => {
      socket?.off("status");
      socket?.off("p_start");
      socket?.off("printlog");
      socket?.off("p_endlogs");
      socket?.off("disconnect");
      socket?.off("connect");
    };
  }, []); // Dependency array is empty

  useEffect(() => {
    const savedAlert = localStorage.getItem("disconnectAlert");
    if (savedAlert) {
      setAlertMessage(savedAlert);
    }

    if (!socket?.connected) {
      localStorage.setItem("disconnectAlert", serverBreak);
      setAlertMessage(serverBreak);
    }
  }, []);

  const handleStatusChange = (terminalId: string, status: TerminalStatus) => {
    setTerminals((prevTerminals) => {
      return (
        prevTerminals?.map((terminal) => {
          if (terminal.tid === terminalId) {
            return { ...terminal, status: status };
          }
          return terminal;
        }) || null
      );
    });
  };

  const handleReportChange = (
    tid: string,
    message: string,
    timestamp: string
  ) => {
    setReports((prevReports) => {
      if (!Array.isArray(prevReports)) {
        return [];
      }
      return prevReports.map((report) => {
        if (report.tid === tid) {
          return { ...report, status: message, created_timestamp: timestamp };
        }
        return report;
      });
    });
  };

  const handlePageChange = (
    _: MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    setCurrentPage(newPage);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value.trim());
    setCurrentPage(0);
  };

  const handleLocationChange = (
    _: React.ChangeEvent<any>,
    value: string | null
  ) => {
    setSelectedLocation(value);
    setCurrentPage(0);
  };

  const handleRackChange = (
    _: React.ChangeEvent<any>,
    value: string | null
  ) => {
    setSelectedRack(value);
    setCurrentPage(0);
  };

  const handleActiveChange = (
    _: React.ChangeEvent<any>,
    value: string | null
  ) => {
    setSelectStatus(value);
    setCurrentPage(0);
  };

  const sortedTerminals = terminals?.sort((a, b) => {
    const locationA = a.location || "";
    const locationB = b.location || "";
    const locationComparison = locationA.localeCompare(locationB);
    if (locationComparison !== 0) {
      return locationComparison;
    }

    const rackA = a.rack || "";
    const rackB = b.rack || "";
    return rackA.localeCompare(rackB);
  });

  useEffect(() => {
    const filteredData = sortedTerminals?.filter(
      (terminal) =>
        (!selectedLocation || terminal.location === selectedLocation) &&
        (!selectedRack || terminal.rack === selectedRack) &&
        (!selectStatus || terminal.status === selectStatus) &&
        (!searchTerm || terminal.number.includes(searchTerm))
    );

    setTotalTerminals(filteredData?.length || 0);

    const filteredTerminals = filteredData?.slice(
      currentPage * ROWS_PER_PAGE,
      (currentPage + 1) * ROWS_PER_PAGE
    );

    setShowTerminals(filteredTerminals || []);
  }, [
    terminals,
    currentPage,
    searchTerm,
    selectedLocation,
    selectedRack,
    selectStatus,
  ]);

  useEffect(() => {
    localStorage.setItem("searchedTerm", searchTerm || "");
    localStorage.setItem("selectedLocation", selectedLocation || "");
    localStorage.setItem("selectedRack", selectedRack || "");
    localStorage.setItem("selectStatus", selectStatus || "");
  }, [searchTerm, selectedLocation, selectedRack, selectStatus]);

  useEffect(() => {
    const savedSearch = localStorage.getItem("searchTerm") || null;
    const savedLocation = localStorage.getItem("selectedLocation") || null;
    const savedRack = localStorage.getItem("selectedRack") || null;
    const savedStatus = localStorage.getItem("selectStatus") || null;

    if (savedSearch !== null) setSearchTerm(savedSearch);
    if (savedLocation !== null) setSelectedLocation(savedLocation);
    if (savedRack !== null) setSelectedRack(savedRack);
    if (savedStatus !== null) setSelectStatus(savedStatus);
  }, []);

  return (
    <BaseLayout>
      <Container className={styles.containerWidth}>
        <Box className={styles.tableHeading}>
          <Typography
            sx={{ display: "flex", alignItems: "center" }}
            variant="h6"
          >
            Terminals &nbsp;
            <SearchBar
              onSearchChange={handleSearchChange}
              searchValue={searchTerm}
            />
            &nbsp;&nbsp;
            <Autocomplete
              size="small"
              sx={{ width: "150px" }}
              options={[Locations.HRPN, Locations.MDY, Locations.MEPY]}
              value={selectedLocation}
              onChange={handleLocationChange}
              renderInput={(params) => (
                <TextField {...params} label="Location" variant="outlined" />
              )}
            />
            <Autocomplete
              size="small"
              sx={{ width: "120px" }}
              options={["1", "2", "3", "4"]}
              value={selectedRack}
              onChange={handleRackChange}
              renderInput={(params) => (
                <TextField {...params} label="Rack" variant="outlined" />
              )}
            />
            <Autocomplete
              size="small"
              sx={{ width: "150px" }}
              options={["online", "offline", "busy"]}
              value={selectStatus}
              onChange={handleActiveChange}
              renderInput={(params) => (
                <TextField {...params} label="Status" variant="outlined" />
              )}
            />
          </Typography>
          <Drawer terminals={terminals} />
        </Box>
        {(TerminalDataError as Error) && (
          <Alert className={styles.alert} severity="error">
            {(TerminalDataError as Error).message}
          </Alert>
        )}
        {alertMessage && (
          <Tooltip title="Terminal status and provision tasks won't be up-to-date. Please try again after reconnection">
            <Alert
              className={styles.alert}
              severity={severityLevel(alertMessage)}
            >
              {alertMessage}
            </Alert>
          </Tooltip>
        )}

        <Paper elevation={3}>
          <Table
            data={showTerminals ? showTerminals : null}
            socket={socket}
            task_reports={reports}
          />
          <TablePagination
            rowsPerPageOptions={[6]}
            component="div"
            rowsPerPage={ROWS_PER_PAGE}
            page={currentPage}
            count={totalTerminals}
            onPageChange={handlePageChange}
          />
        </Paper>
      </Container>
    </BaseLayout>
  );
};

export default TerminalList;
