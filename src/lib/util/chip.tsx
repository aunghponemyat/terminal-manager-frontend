import Chip from "@mui/material/Chip";

const generateTerminalStatus = (status: string) => {
  switch (status) {
    case "busy":
      return <Chip color="warning" label={status} />;
    case "offline":
      return <Chip color="error" label={status} />;
    case "online":
      return <Chip color="success" label={status} />;
    default:
      return <Chip color="info" label="N/A" />;
  }
};

const generateProvisionStatus = (status: string) => {
  switch (status) {
    case "failure":
      return <Chip color="error" label={status} />;
    case "in progress":
      return <Chip color="warning" label={status} />;
    case "success":
      return <Chip color="success" label={status} />;
    default:
      return <Chip color="info" label="N/A" />;
  }
};

export { generateProvisionStatus, generateTerminalStatus };
