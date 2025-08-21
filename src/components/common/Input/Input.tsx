import { Control, Controller } from "react-hook-form";

import TextField from "@mui/material/TextField";

import styles from "./input.module.scss";

type InputProps = {
  control: Control;
  isEditable: boolean;
  label: string;
  name: string;
  onChange: any;
  value: string;
};

const Input = ({
  control,
  isEditable,
  label,
  name,
  value,
  onChange,
}: InputProps) => {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <TextField
          className={styles.input}
          fullWidth={true}
          InputProps={{ readOnly: isEditable, required: true }}
          label={label}
          onChange={(e) => {
            field.onChange(e);
            onChange(e);
          }}
          value={field.value || value}
        />
      )}
    />
  );
};

export default Input;
