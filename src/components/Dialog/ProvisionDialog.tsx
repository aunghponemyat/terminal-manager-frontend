import React, { useState } from "react";

import { DefaultEventsMap } from "@socket.io/component-emitter";
import { Socket } from "socket.io-client";

import CloseIcon from "@mui/icons-material/Close";
import { Container, Typography } from "@mui/material";
import Button from "@mui/material/Button";
import AlertDialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { styled } from "@mui/material/styles";

import { MODELS } from "@/config";

import styles from "./dialog.module.scss";

type provisionProps = {
  tid: string;
  status: string;
  socket: Socket<DefaultEventsMap, DefaultEventsMap> | null;
};

type actionProps = {
  action: string;
  model: string;
};

const FormContainer = styled("div")(({ theme }) => ({
  display: "flex",

  flexDirection: "column",
  padding: theme.spacing(3),
}));

const BootstrapDialog = styled(AlertDialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

function BootstrapDialogTitle(props: DialogTitleProps) {
  const { children, onClose, ...other } = props;

  const handleIconClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    onClose();
  };

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      <IconButton
        aria-label="close"
        onClick={handleIconClick}
        sx={{
          position: "absolute",
          right: 8,
          top: 8,
          color: (theme) => theme.palette.grey[500],
        }}
      >
        <CloseIcon />
      </IconButton>
    </DialogTitle>
  );
}

const ProvisionDialog = ({ tid, status, socket }: provisionProps) => {
  const [open, setOpen] = useState(false);
  const [model, setModel] = useState("");
  const [action, setAction] = useState("");
  const [showModelSelect, setShowModelSelect] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSelectModel = (e: SelectChangeEvent) => {
    const model_name = e.target.value;
    setModel(model_name);
  };

  const handleSelectAction = (e: SelectChangeEvent) => {
    const action = e.target.value;
    setAction(action);
    setShowModelSelect(action === "manual");
  };

  const handleAuto = (e: React.MouseEvent<HTMLButtonElement>, tid: string) => {
    e.preventDefault();
    socket?.emit("auto", { tid: tid });
    handleClose();
  };

  const handleManual = (
    e: React.FormEvent<HTMLButtonElement>,
    tid: string,
    model: string
  ) => {
    e.preventDefault();
    socket?.emit("manual", { tid: tid, model: model });
    handleClose();
  };

  const ApplyAction = ({ action, model }: actionProps) => {
    switch (action) {
      case "auto":
        return (
          <DialogActions>
            <Button
              autoFocus
              onClick={(e) => handleAuto(e, tid)}
              disabled={status === "busy"}
            >
              Apply
            </Button>
          </DialogActions>
        );

      case "manual":
        return (
          <DialogActions>
            <Button
              autoFocus
              onClick={(e) => handleManual(e, tid, model)}
              disabled={!model || status === "busy"}
            >
              Apply
            </Button>
          </DialogActions>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <Button
        variant="contained"
        onClick={handleOpen}
        disabled={status === "offline" || status === "busy"}
      >
        Provision
      </Button>
      {open && (
        <BootstrapDialog
          onClose={handleClose}
          aria-labelledby="customized-dialog-title"
          open={open}
        >
          <Container className={styles.titleContainer}>
            <BootstrapDialogTitle
              id="customized-dialog-title"
              onClose={handleClose}
            >
              <Typography className={styles.dialogTitleProvision}>
                Start Provision
              </Typography>
            </BootstrapDialogTitle>
          </Container>

          <DialogContent className={styles.dialogContent} dividers>
            <FormContainer>
              <FormControl sx={{ m: 1, pb: "1em", width: "15em" }}>
                <InputLabel id="demo-simple-select-label">
                  Provision type
                </InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  name="action"
                  value={action}
                  label="Provision Type"
                  onChange={handleSelectAction}
                >
                  <MenuItem value="auto">Auto</MenuItem>
                  <MenuItem value="manual">Manual</MenuItem>
                </Select>
              </FormControl>
              {showModelSelect && (
                <FormControl sx={{ m: 1, pb: "1em", width: "15em" }}>
                  <InputLabel id="demo-simple-select-label">
                    Select Model
                  </InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    name="model"
                    value={model}
                    label="Select Model"
                    onChange={handleSelectModel}
                  >
                    {MODELS.map((deviceModel: string) => (
                      <MenuItem key={model} value={deviceModel}>
                        {deviceModel}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              )}
            </FormContainer>
          </DialogContent>
          <ApplyAction action={action} model={model} />
        </BootstrapDialog>
      )}
    </div>
  );
};

export default ProvisionDialog;
