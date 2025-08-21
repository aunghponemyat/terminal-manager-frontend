import { Fragment, useState } from "react";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";

import DrawerForm from "./Drawerform";

import type { Terminal } from "@/types";

type Anchor = "right";
type DrawerProps = {
  terminals: Terminal[] | null;
};

const SwipeableTemporaryDrawer = ({ terminals }: DrawerProps) => {
  const [state, setState] = useState({ right: false });

  const handleCancel = () => {
    setState((prevState) => ({
      ...prevState,
      right: false,
    }));
  };

  const toggleDrawer =
    (anchor: Anchor, open: boolean) => (event: React.MouseEvent) => {
      if (event && event.type === "keydown") {
        return;
      }
      setState({ ...state, [anchor]: open });
    };

  const list = (_: Anchor) => (
    <Box width="500px" role="presentation">
      <Divider />
      <DrawerForm handleClose={handleCancel} terminals={terminals} />
    </Box>
  );

  return (
    <div>
      <Fragment>
        <Button
          color="success"
          startIcon={<AddRoundedIcon />}
          variant="contained"
          onClick={toggleDrawer("right", true)}
        >
          Add New Terminal
        </Button>
        <SwipeableDrawer
          anchor="right"
          open={state["right"]}
          onClose={toggleDrawer("right", false)}
          onOpen={toggleDrawer("right", true)}
        >
          {list("right")}
        </SwipeableDrawer>
      </Fragment>
    </div>
  );
};

export default SwipeableTemporaryDrawer;
