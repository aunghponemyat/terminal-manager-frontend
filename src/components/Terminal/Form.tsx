import { useState } from "react";
import { useForm } from "react-hook-form";

import Button from "@mui/material/Button";

import { Input } from "@/components/common";

import type { Terminal } from "@/types";

type TerminalFormProps = {
  editable: boolean;
  terminal: Terminal;
};

const Form = ({ editable, terminal }: TerminalFormProps) => {
  const { control } = useForm<any>({ defaultValues: terminal });
  const [formData, setFormData] = useState({
    name: terminal?.name || "",
    mgmt_ip: terminal?.mgmt_ip || "",
    product_model: terminal?.product_model || "",
    location: terminal?.location || "",
    rack: terminal?.rack || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const handleCancel = () => {
    setFormData({
      name: terminal.name || "",
      mgmt_ip: terminal?.mgmt_ip || "",
      product_model: terminal?.product_model || "",
      location: terminal?.location || "",
      rack: terminal?.rack || "",
    });
  };

  return (
    <>
      <Input
        control={control}
        isEditable={editable}
        label="Name"
        name="name"
        value={formData.name || ""}
        onChange={handleChange}
      />
      <Input
        control={control}
        isEditable={editable}
        label="Terminal ID"
        name="terminalID"
        value={terminal.tid}
        onChange={handleChange}
      />
      <Input
        control={control}
        isEditable={editable}
        label="MAC Address"
        name="mac"
        value={terminal.mac}
        onChange={handleChange}
      />
      <Input
        control={control}
        isEditable={editable}
        label="IP Address"
        name="ip"
        value={terminal.mgmt_ip}
        onChange={handleChange}
      />
      <Input
        control={control}
        isEditable={editable}
        label="Location"
        name="location"
        value={terminal.location}
        onChange={handleChange}
      />
      <Input
        control={control}
        isEditable={editable}
        label="Rack"
        name="rack"
        value={terminal.rack}
        onChange={handleChange}
      />
      <Button variant="contained" color="success" type="submit">
        Save
      </Button>
      <Button
        variant="contained"
        color="error"
        sx={{ ml: "25px" }}
        onClick={handleCancel}
      >
        Cancel
      </Button>
    </>
  );
};

export default Form;
