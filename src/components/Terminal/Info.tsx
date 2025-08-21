import { useState } from "react";

import EditRoundedIcon from "@mui/icons-material/EditRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import Form from "./Form";

import styles from "./terminal.module.scss";

import type { Terminal } from "@/types";

type InfoProps = {
  terminal: Terminal;
};

const Info = ({ terminal }: InfoProps) => {
  const [isEditable, setisEditable] = useState(false);
  const [isInfoExpanded, setIsInfoExpanded] = useState(false);

  const handleBasicInfo = () => {
    setIsInfoExpanded((prevState) => !prevState);
  };

  const handleEdit = () => {
    setisEditable((prevState) => !prevState);
  };

  return (
    <Accordion
      className={styles.terminalContainer}
      expanded={isInfoExpanded}
      onChange={handleBasicInfo}
    >
      <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />}>
        <Typography variant="h6">Basic Info</Typography>
        {isInfoExpanded && (
          <Button
            className={styles.button}
            color="success"
            onClick={handleEdit}
            startIcon={<EditRoundedIcon />}
            variant="contained"
          >
            Edit
          </Button>
        )}
      </AccordionSummary>
      <AccordionDetails>
        <Form editable={isEditable} terminal={terminal} />
      </AccordionDetails>
    </Accordion>
  );
};

export default Info;
