import { MouseEvent, useState } from "react";

import { DefaultEventsMap } from "@socket.io/component-emitter";
import { Socket } from "socket.io-client";

import CloseIcon from "@mui/icons-material/Close";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import { Typography } from "@mui/material";
import Button from "@mui/material/Button";
import AlertDialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { styled } from "@mui/material/styles";

import { deleteTerminal } from "@/lib/api";

import styles from "./dialog.module.scss";

type DialogProps = {
  tid: string;
  number: string;
  status: string;
  socket: Socket<DefaultEventsMap, DefaultEventsMap> | null;
};

type powerMenuProps = {
  action: string;
};

type certainProps = Pick<DialogProps, "tid" | "number">;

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

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose} // Directly use onClose here
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
}

const Dialog = ({ tid, number, status, socket }: DialogProps) => {
  const [anchorElSettings, setAnchorElSettings] = useState<{
    element: null | HTMLElement;
    tid: string;
  }>({ element: null, tid: "" });

  const [open, setOpen] = useState(false);
  const [currentAction, setCurrentAction] = useState<string | null>(null);

  const handleClickOpen = (action: string) => {
    setCurrentAction(action);
    setOpen(true);
  };

  const handleMenuOpen = (e: MouseEvent<HTMLButtonElement>, tid: string) => {
    setAnchorElSettings({ element: e.currentTarget, tid });
  };

  const handleMenuClose = (_: MouseEvent<HTMLButtonElement>) => {
    setAnchorElSettings({ element: null, tid: "" });
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleReboot = (e: MouseEvent<HTMLButtonElement>, tid: string) => {
    e.preventDefault();
    socket?.emit("reboot", { tid: tid });
  };

  const handleShutdown = (e: MouseEvent<HTMLButtonElement>, tid: string) => {
    e.preventDefault();
    socket?.emit("shutdown", { tid: tid });
  };

  const DialogText = (action: string) => {
    switch (action) {
      case "shutdown":
        return `Are you sure you want to shutdown ${number}?`;

      case "reboot":
        return `Are you sure you want to reboot ${number}?`;

      default:
        return null;
    }
  };

  const PowerMenu = ({ action }: powerMenuProps) => {
    switch (action) {
      case "shutdown":
        return (
          <div>
            <DialogActions>
              <Button autoFocus onClick={(e) => handleShutdown(e, tid)}>
                Confirm
              </Button>
            </DialogActions>
          </div>
        );

      case "reboot":
        return (
          <div>
            <DialogActions>
              <Button autoFocus onClick={(e) => handleReboot(e, tid)}>
                Confirm
              </Button>
            </DialogActions>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <IconButton size="small" onClick={(e) => handleMenuOpen(e, tid)}>
        <MoreVertIcon />
      </IconButton>
      <Menu
        anchorEl={anchorElSettings.element}
        open={Boolean(anchorElSettings) && anchorElSettings.tid === tid}
        onClose={handleMenuClose}
      >
        <MenuItem
          className={styles.menuItem}
          onClick={() => handleClickOpen("shutdown")}
          disabled={status === "offline" || status == "busy"}
        >
          <PowerSettingsNewIcon color="error" />
          &nbsp; Shutdown
        </MenuItem>
        {/* {open && <ActionMenu action={currentAction || ""} />} */}

        <MenuItem
          className={styles.menuItem}
          onClick={() => handleClickOpen("reboot")}
          disabled={status === "offline" || status == "busy"}
        >
          <RestartAltIcon color="info" />
          &nbsp; Reboot
        </MenuItem>
        {open && (
          <BootstrapDialog
            onClose={handleClose}
            aria-labelledby="customized-dialog-title"
            open={open}
          >
            <BootstrapDialogTitle
              id="customized-dialog-title"
              onClose={handleClose}
            >
              <Typography className={styles.dialogTitle}>
                <ReportProblemIcon />
                &nbsp; WARNING!
              </Typography>
            </BootstrapDialogTitle>
            <DialogContent className={styles.dialogContent} dividers>
              {DialogText(currentAction || "")}
            </DialogContent>
            <PowerMenu action={currentAction || ""} />
          </BootstrapDialog>
        )}
      </Menu>
    </div>
  );
};

const DeleteDialog = ({ tid, number }: certainProps) => {
  const [open, setOpen] = useState(false);

  const handleOpen = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleDelete = async (
    _: MouseEvent<HTMLButtonElement>,
    tid: string
  ) => {
    await deleteTerminal(tid);
    window.location.reload();
    handleClose();
  };

  return (
    <div>
      <IconButton size="small" onClick={handleOpen}>
        <DeleteForeverIcon color="error" />
      </IconButton>
      {open && (
        <BootstrapDialog
          onClose={handleClose}
          aria-labelledby="customized-dialog-title"
          open={open}
        >
          <BootstrapDialogTitle
            id="customized-dialog-title"
            onClose={handleClose}
          >
            <Typography className={styles.dialogTitle}>
              <ReportProblemIcon />
              &nbsp; WARNING!
            </Typography>
          </BootstrapDialogTitle>
          <DialogContent className={styles.dialogContent} dividers>
            Are you sure you want to remove {number}?
          </DialogContent>
          <DialogActions>
            <Button autoFocus onClick={(e) => handleDelete(e, tid)}>
              Confirm
            </Button>
          </DialogActions>
        </BootstrapDialog>
      )}
    </div>
  );
};

export { Dialog, DeleteDialog };
