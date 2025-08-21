import { MouseEvent, useState } from "react";

import AccountCircleRoundedIcon from "@mui/icons-material/AccountCircleRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Tooltip from "@mui/material/Tooltip";

import styles from "./appbar.module.scss";

const UserSettings = () => {
  const [anchorElSettings, setAnchorElSettings] = useState<null | HTMLElement>(
    null
  );

  const handleOpenSettings = (event: MouseEvent<HTMLElement>) => {
    setAnchorElSettings(event.currentTarget);
  };

  const handleCloseSettings = () => {
    setAnchorElSettings(null);
  };

  return (
    <Box className={styles.menuSettings}>
      <Tooltip title="Open account">
        <IconButton className={styles.settingIcon} onClick={handleOpenSettings}>
          <AccountCircleRoundedIcon fontSize="large" />
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchorElSettings}
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        className={styles.menuDropdown}
        data-testid="menu"
        id="menu-bar"
        keepMounted={true}
        onClose={handleCloseSettings}
        open={Boolean(anchorElSettings)}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <MenuItem></MenuItem>
        <Divider />
        <MenuItem>
          <ListItemIcon className={styles.logoutIcon}>
            <LogoutRoundedIcon />
          </ListItemIcon>
          <ListItemText>Logout</ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default UserSettings;
