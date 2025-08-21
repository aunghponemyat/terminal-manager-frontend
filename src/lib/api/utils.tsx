import { useNavigate } from "react-router-dom";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Typography } from "@mui/material";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";

import { TerminalStatus } from "@/types";

const generateChip_terminal = (status: string) => {
  switch (status) {
    case "online":
      return <Chip color="success" label={status} />;
    case "offline":
      return <Chip color="error" label={status} />;
    case "busy":
      return (
        <Chip sx={{ bgcolor: "#e86e23", color: "#ffffff" }} label={status} />
      );
    default:
      return <Chip color="info" label="unknown" />;
  }
};

const generateChip_report = (log: string) => {
  switch (log) {
    case "Failed":
      return <Chip color="error" label={log} />;
    case "Success":
      return <Chip color="success" label={log} />;
    case "Processing...":
      return <Chip color="warning" label={log} />;
    default:
      return <Chip color="info" label="N/A" />;
  }
};

const getStatusState = (status: string) => {
  switch (status) {
    case TerminalStatus.ENABLED:
      return false;
    case TerminalStatus.DISABLED:
      return true;
    case TerminalStatus.BUSY:
      return true;
  }
};

const Backbutton = () => {
  const navigate = useNavigate();
  const goBack = () => {
    navigate(-1);
  };
  return (
    <Tooltip title="back">
      <Chip
        label={
          <IconButton size="small" onClick={goBack} sx={{ color: "#ffffff" }}>
            <ArrowBackIcon />
            <Typography fontSize={14} color="#ffffff">
              &nbsp; Back
            </Typography>
          </IconButton>
        }
        sx={{
          backgroundColor: "#263c91",
          paddingTop: "10px",
          paddingBottom: "10px",
        }}
      />
    </Tooltip>
  );
};

export {
  Backbutton,
  generateChip_terminal,
  generateChip_report,
  getStatusState,
};
