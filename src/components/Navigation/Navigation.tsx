import { Link as RouterLink } from "react-router-dom";

import Link from "@mui/material/Link";

import styles from "./navigation.module.scss";

const Navigation = () => {
  return (
    <div>
      <Link className={styles.link} component={RouterLink} to="/">
        Terminals
      </Link>
      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      <Link className={styles.link} component={RouterLink} to="/printers">
        Printers
      </Link>
    </div>
  );
};

export default Navigation;
