import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  ListItemIcon,
  Chip,
} from "@mui/material";
import { Add as AddIcon, Logout as LogoutIcon } from "@mui/icons-material";
import { useTasks } from "../../hooks/useTasks";
import { USERS } from "../../constants/Board";
import { UserRole } from "../../types/Auth";
import TaskForm from "../task/TaskForm";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const { currentUser, createTask, changeCurrentUser } = useTasks();
  let navigate = useNavigate();

  const [openTaskForm, setOpenTaskForm] = useState(false);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const openMenu = Boolean(anchorEl);

  const handleOpenTaskForm = () => {
    setOpenTaskForm(true);
  };

  const handleCloseTaskForm = () => {
    setOpenTaskForm(false);
  };

  const handleCreateTask = (formData: any) => {
    createTask(formData);
  };

  const handleOpenMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    changeCurrentUser(null);
    handleCloseMenu();
    navigate("/login"); // ← Navegar a login
  };

  const getRoleColor = (role: UserRole) => {
    return role === UserRole.DEVELOPER ? "primary" : "secondary";
  };

  if (!currentUser) {
    return null;
  }

  return (
    <>
      <AppBar
        position="sticky"
        elevation={1}
        sx={{ backgroundColor: "#1976d2" }}
      >
        <Toolbar>
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, fontWeight: "bold", mr: 4 }}
          >
            Jira Board
          </Typography>
          {/* Botón para crear nueva tarea */}
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleOpenTaskForm}
            sx={{
              mr: 2,
              backgroundColor: "white",
              color: "#1976d2",
              "&:hover": {
                backgroundColor: "#f5f5f5",
              },
            }}
          >
            Crear Tarea
          </Button>

          {/* Avatar y nombre del usuario logueado */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
            }}
            onClick={handleOpenMenu}
          >
            <Avatar
              sx={{
                backgroundColor: currentUser.color,
                width: 40,
                height: 40,
              }}
            >
              {currentUser.avatar}
            </Avatar>
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <Typography variant="body2" fontWeight="bold" color="white">
                {currentUser.name}
              </Typography>
              <Chip
                label={currentUser.role.toUpperCase()}
                size="small"
                color={getRoleColor(currentUser.role)}
                sx={{ height: 18, fontSize: "0.65rem" }}
              />
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Menú desplegable del usuario */}
      <Menu
        anchorEl={anchorEl}
        open={openMenu}
        onClose={handleCloseMenu}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <MenuItem disabled>
          <Box>
            <Typography variant="body1" fontWeight="bold">
              {currentUser.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {currentUser.email}
            </Typography>
          </Box>
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <LogoutIcon fontSize="small" />
          </ListItemIcon>
          Cerrar Sesión
        </MenuItem>
      </Menu>
      <TaskForm
        open={openTaskForm}
        onClose={handleCloseTaskForm}
        onSubmit={handleCreateTask}
        users={USERS}
      />
    </>
  );
}
