import { PropsWithChildren, useState } from "react";

import EditIcon from "@mui/icons-material/Edit";
import MuiAccordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import styles from "./Accordion.module.scss";

type AccordionProps = {
  onSubmit: () => void;
  onCancel: () => void;
  toggleEdit: boolean;
};

const Accordion = ({
  onSubmit,
  onCancel,
  children,
  toggleEdit,
}: PropsWithChildren<AccordionProps>) => {
  const [isInfoExpanded, setIsInfoExpanded] = useState(false);
  const [editIcon, seteditIcon] = useState(toggleEdit);

  const handleBasicInfo = () => {
    setIsInfoExpanded((prevState) => !prevState);
  };

  const handleEdit = () => {
    seteditIcon((prevState) => !prevState);
  };

  const handleSave = async () => {
    onSubmit();
    seteditIcon(false);
  };

  const handleCancel = () => {
    seteditIcon(false);
    onCancel();
  };

  return (
    <MuiAccordion
      elevation={3}
      expanded={isInfoExpanded}
      className={styles.terminalContainer}
      onChange={handleBasicInfo}
    >
      <AccordionSummary>
        <Typography variant="h6">Basic Info</Typography>
        {!editIcon ? (
          <Button
            variant="contained"
            onClick={handleEdit}
            endIcon={<EditIcon />}
          >
            Edit
          </Button>
        ) : (
          <div>
            <Button variant="contained" color="success" onClick={handleSave}>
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
          </div>
        )}
      </AccordionSummary>
      <AccordionDetails>{children}</AccordionDetails>
    </MuiAccordion>
  );
};

export default Accordion;
