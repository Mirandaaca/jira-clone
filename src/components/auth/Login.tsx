// components/Auth/Login.tsx

import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Chip,
  Container,
} from "@mui/material";
import { useTasks } from "../../hooks/useTasks";
import { USERS } from "../../constants/Board";
import { UserRole } from "../../types/Auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { changeCurrentUser } = useTasks();
  let navigate = useNavigate();
 const handleLogin = (userId: string) => {
    const user = USERS.find((u) => u.id === userId);
    if (user) {
      changeCurrentUser(user);
      navigate("/board");
    }
  };

  // Obtener color del chip según el rol
  const getRoleColor = (role: UserRole) => {
    return role === UserRole.DEVELOPER ? "primary" : "secondary";
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Container maxWidth="sm" sx={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
        <Paper elevation={3} sx={{ p: { xs: 2, sm: 4 }, width: "100%", maxWidth: 420, mx: "auto", boxSizing: "border-box" }}>
          {/* Header */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Kanban Board
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Selecciona tu usuario para iniciar sesión
            </Typography>
          </Box>

          {/* Lista de usuarios */}
          <List sx={{ width: "100%" }}>
            {USERS.map((user) => (
              <ListItem key={user.id} disablePadding sx={{ mb: 2 }}>
                <ListItemButton
                  onClick={() => handleLogin(user.id)}
                  sx={{
                    borderRadius: 2,
                    border: "2px solid transparent",
                    py: 2,
                    pl: 2,
                    pr: 1.5,
                    alignItems: "center",
                    "&:hover": {
                      border: "2px solid #1976d2",
                      backgroundColor: "#f0f4ff",
                    },
                  }}
                >
                  {/* Avatar del usuario */}
                  <ListItemAvatar sx={{ minWidth: 72, mr: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Avatar
                      sx={{
                        backgroundColor: user.color,
                        width: 56,
                        height: 56,
                        fontSize: 24,
                        boxShadow: 1,
                      }}
                    >
                      {user.avatar}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.5,
                        }}
                      >
                        <Typography variant="h6">{user.name}</Typography>
                        <Chip
                          label={user.role.toUpperCase()}
                          size="small"
                          color={getRoleColor(user.role)}
                        />
                      </Box>
                    }
                    secondary={user.email}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Paper>
      </Container>
    </Box>
  );
}