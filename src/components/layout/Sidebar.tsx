import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Typography,
  Avatar,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  ViewList as ViewListIcon,
  BarChart as BarChartIcon,
  BugReport as BugReportIcon,
  Settings as SettingsIcon,
} from "@mui/icons-material";
import { SIDEBAR_ITEMS } from "../../constants/Board";

const DRAWER_WIDTH = 240;
const ICON_MAP: { [key: string]: React.ReactElement } = {
  dashboard: <DashboardIcon />,
  view_list: <ViewListIcon />,
  bar_chart: <BarChartIcon />,
  bug_report: <BugReportIcon />,
  settings: <SettingsIcon />,
};

export default function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: DRAWER_WIDTH,
          boxSizing: "border-box",
          backgroundColor: "#f5f5f5",
        },
      }}
    >
      <Box
        sx={{
          p: 2,
          display: "flex",
          alignItems: "center",
          gap: 1,
        }}
      >
        <Avatar
          sx={{
            backgroundColor: "#1976d2",
            width: 32,
            height: 32,
          }}
        >
          K
        </Avatar>
        <Box>
          <Typography variant="body2" fontWeight="bold">
            Jira Project
          </Typography>
        </Box>
      </Box>

      <Divider />

      <List>
        {SIDEBAR_ITEMS.map((item, index) => (
          <ListItem key={item.id} disablePadding>
            <ListItemButton
              selected={index === 0}
              sx={{
                "&.Mui-selected": {
                  backgroundColor: "#e3f2fd",
                  borderRight: "3px solid #1976d2",
                },
                "&.Mui-selected:hover": {
                  backgroundColor: "#e3f2fd",
                },
              }}
            >
              <ListItemIcon>{ICON_MAP[item.icon]}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Divider />

      <Box sx={{ mt: "auto", p: 2 }}>
        <Typography variant="caption" color="text.secondary">
          Jira Board
        </Typography>
      </Box>
    </Drawer>
  );
}
