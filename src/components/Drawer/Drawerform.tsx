import React, { FormEvent, useState } from "react";

import { Button, TextField, Typography } from "@mui/material";
import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import { styled } from "@mui/material/styles";

import { createTerminal } from "@/lib/api";
import { Locations } from "@/types";

import type { Payload, Terminal } from "@/types";

interface DrawerProps {
  handleClose: () => void;
  terminals: Array<Terminal> | null;
}

const CustomPadding = styled(Box)({
  display: "flex",
  paddingLeft: "200px",
  paddingTop: "20px",
});

const FormContainer = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  padding: theme.spacing(3),
}));

const DrawerForm = ({ handleClose, terminals }: DrawerProps) => {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [mac, setMac] = useState("");
  const [mgmt_ip, setIp] = useState("");
  const [product_model, setProductModel] = useState("SC");
  const [location, setLocation] = useState("HRPN");
  const [rack, setRack] = useState("1");
  const [_, setError] = useState<string | null>(null);

  const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setName(name);
  };

  const handleChangeNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    const number = e.target.value;
    setNumber(number);
  };

  const handleChangeMac = (e: React.ChangeEvent<HTMLInputElement>) => {
    const mac = e.target.value;
    setMac(mac);
  };

  const handleChangeIP = (e: React.ChangeEvent<HTMLInputElement>) => {
    const mgmt_ip = e.target.value;
    setIp(mgmt_ip);
  };

  const handleSelectLocation = (event: SelectChangeEvent) => {
    const location = event.target.value;
    setLocation(location);
  };

  const handleSelectProductModel = (event: SelectChangeEvent) => {
    const product_model = event.target.value;
    setProductModel(product_model);
  };

  const handleSelectRack = (event: SelectChangeEvent) => {
    const rack = event.target.value;
    setRack(rack);
  };

  const isValidMac = (mac: string) => {
    const eui48 = /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/;
    return eui48.test(mac);
  };

  const isValidIp = (ip: string) => {
    const regex =
      /^(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[0-1]?[0-9][0-9]?)$/;
    return regex.test(ip);
  };

  const newTerminal = {
    name,
    number,
    mac,
    mgmt_ip,
    product_model,
    location,
    rack,
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name || !number || !mac || !mgmt_ip) {
      alert("Please enter all fields");
      return;
    }

    if (!isValidMac(mac)) {
      window.alert("Invalid MAC address format!");
      return;
    }

    if (!isValidIp(mgmt_ip)) {
      window.alert("Invalid IP address format!");
      return;
    }

    if (Array.isArray(terminals)) {
      console.log("Terminals:", terminals);
      if (terminals.some((terminal) => terminal.mac === mac)) {
        window.alert("MAC address is already in use!");
        return;
      }
      if (terminals.some((terminal) => terminal.mgmt_ip === mgmt_ip)) {
        window.alert("IP address is already in use!");
        return;
      }
      if (terminals.some((terminal) => terminal.name === name)) {
        window.alert("Name is already in use!");
        return;
      }
      if (terminals.some((terminal) => terminal.number === number)) {
        window.alert("Number is already in use!");
        return;
      }
    }

    try {
      const payload = newTerminal;
      await createTerminal(payload as Payload);
      setName("");
      setNumber("");
      setMac("");
      setIp("");
      setProductModel("SC");
      setLocation("HRPN");
      setRack("1");
      window.alert("Terminal created!");
    } catch (error) {
      console.error("Error creating terminal:", error);
      const errorMessage = (error as Error).message;
      setError(errorMessage);
      window.alert(`Server Error: ${error}`);
    }
  };

  const handleCancel = () => {
    handleClose();
    setName("");
    setNumber("");
    setMac("");
    setIp("");
  };

  return (
    <FormContainer>
      <Typography variant="h6">Add New Terminal</Typography>
      <Stack
        component="form"
        spacing={0.5}
        noValidate
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <TextField
          label="Terminal Name"
          fullWidth={true}
          name="name"
          sx={{ pb: "1em", mt: "1em" }}
          onChange={handleChangeName}
          data-testid="name-textfield"
          value={name}
        />

        <TextField
          label="Terminal No."
          fullWidth={true}
          name="number"
          sx={{ pb: "1em", mt: "1em" }}
          onChange={handleChangeNumber}
          data-testid="name-textfield"
          value={number}
        />

        <TextField
          label="Mac"
          fullWidth={true}
          onChange={handleChangeMac}
          sx={{ pb: "1em" }}
          value={mac}
        />

        <TextField
          label="IP"
          name="mgmt_ip"
          onChange={handleChangeIP}
          fullWidth={true}
          sx={{ pb: "1em" }}
          value={mgmt_ip}
        />

        <FormControl sx={{ m: 1, pb: "1em" }}>
          <InputLabel id="demo-simple-select-label">Product Model</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            name="product_model"
            value={product_model}
            label="Product Model"
            onChange={handleSelectProductModel}
          >
            <MenuItem value="SC">SC</MenuItem>
            <MenuItem value="TX320( 8G 64 G)">TX320( 8G 64 G)</MenuItem>
          </Select>
        </FormControl>
        <FormControl sx={{ m: 1, pb: "1em" }}>
          <InputLabel id="demo-simple-select-label">Location</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            name="location"
            value={location}
            label="location"
            onChange={handleSelectLocation}
          >
            <MenuItem value={Locations.HRPN}>HRPN</MenuItem>
            <MenuItem value={Locations.MEPY}>MEPY</MenuItem>
            <MenuItem value={Locations.MDY}>MDY</MenuItem>
          </Select>
        </FormControl>
        <FormControl sx={{ m: 1, pb: "1em" }}>
          <InputLabel id="demo-simple-select-label">Rack</InputLabel>
          <Select
            labelId="demo-simple-select-label"
            id="demo-simple-select"
            name="rack"
            value={rack}
            label="Rack"
            onChange={handleSelectRack}
          >
            <MenuItem value="1">1</MenuItem>
            <MenuItem value="2">2</MenuItem>
            <MenuItem value="3">3</MenuItem>
            <MenuItem value="4">4</MenuItem>
          </Select>
        </FormControl>
        <CustomPadding>
          <Button variant="contained" color="success" type="submit">
            Create
          </Button>
          <Button
            variant="contained"
            color="error"
            sx={{ ml: "25px" }}
            onClick={handleCancel}
          >
            Cancel
          </Button>
        </CustomPadding>
      </Stack>
    </FormContainer>
  );
};

export default DrawerForm;
