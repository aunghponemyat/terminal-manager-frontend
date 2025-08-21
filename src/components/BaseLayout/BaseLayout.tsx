import { PropsWithChildren } from "react";

import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";

import AppBar from "@/components/AppBar";

import styles from "./baselayout.module.scss";

const BaseLayout = ({ children }: PropsWithChildren) => {
  return (
    <Box className={styles.appContainer}>
      <CssBaseline />
      <Box component="main" className={styles.main}>
        <AppBar />
        {children}
      </Box>
    </Box>
  );
};

export default BaseLayout;
