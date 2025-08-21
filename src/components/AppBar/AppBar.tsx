import MuiAppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";

import Navigation from "@/components/Navigation";

import UserSettings from "./UserSettings";

import styles from "./appbar.module.scss";

const AppBar = () => {
  return (
    <MuiAppBar position="static" className={styles.muibar}>
      <Container className={styles.appbar}>
        <Toolbar disableGutters={true}>
          <Typography
            className={styles.logoName}
            component="a"
            href="/"
            noWrap={true}
            variant="h6"
          >
            Factory Resource Manager
          </Typography>
          <Box className={styles.menuBar}>
            <Navigation />
          </Box>
          <UserSettings />
        </Toolbar>
      </Container>
    </MuiAppBar>
  );
};

export default AppBar;
