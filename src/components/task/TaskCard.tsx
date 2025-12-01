import React from "react";
import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
  Box,
} from "@mui/material";
import type { TaskCardProps } from "../../types/Task";
import { PRIORITY_CONFIG } from "../../constants/Board";


export default function TaskCard({ task, assignee }: TaskCardProps) {
  const getPriorityColor = () => {
    if (!task.priority) return undefined;
    return PRIORITY_CONFIG[task.priority].color;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
    });
  };

  return (
    <Card
      sx={{
        mb: 2,
        cursor: "grab",
        transition: "all 0.2s ease-in-out",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: 3,
        },
        "&:active": {
          cursor: "grabbing",
        },
        borderLeft: task.priority ? `4px solid ${getPriorityColor()}` : "none",
      }}
    >
      <CardContent>
        {/* Título de la tarea */}
        <Typography
          variant="subtitle1"
          fontWeight="bold"
          gutterBottom
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {task.title}
        </Typography>

        {/* Descripción de la tarea */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 2,
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
          {task.description}
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 2,
          }}
        >
          {/* Chip de prioridad */}
          <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
            {task.priority && (
              <Chip
                label={PRIORITY_CONFIG[task.priority].label}
                size="small"
                sx={{
                  backgroundColor: getPriorityColor(),
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "0.7rem",
                }}
              />
            )}
            {/* Fecha de creación */}
            <Typography variant="caption" color="text.secondary">
              {formatDate(task.createdAt)}
            </Typography>
          </Box>

          {/* Avatar del usuario asignado */}
          {assignee && (
            <Avatar
              sx={{
                width: 32,
                height: 32,
                backgroundColor: assignee.color,
                fontSize: "0.875rem",
              }}
            >
              {assignee.avatar}
            </Avatar>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}