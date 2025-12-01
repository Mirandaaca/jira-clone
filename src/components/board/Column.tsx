import React from "react";
import { useDroppable } from "@dnd-kit/core";
import { Box, Typography, Paper, Badge } from "@mui/material";
import type { ColumnProps } from "../../types/Board";
import { COLUMNS_CONFIG } from "../../constants/Board";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import SortableTaskCard from "./DraggableTaskCard";

export default function Column({ column, users }: ColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const columnConfig = COLUMNS_CONFIG.find((c) => c.id === column.id);

  const getAssignee = (assigneeId: string) => {
    return users.find((user) => user.id === assigneeId);
  };

  return (
    <Box
      sx={{
        minWidth: 300,
        maxWidth: 300,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 2,
          mb: 2,
          backgroundColor: columnConfig?.color || "#e0e0e0",
          borderRadius: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="h6" fontWeight="bold">
            {column.title}
          </Typography>
          <Badge
            badgeContent={column.tasks.length}
            color="primary"
            sx={{
              "& .MuiBadge-badge": {
                backgroundColor: "white",
                color: "#1976d2",
                fontWeight: "bold",
              },
            }}
          />
        </Box>
      </Paper>
      <Box
        ref={setNodeRef}
        sx={{
          flex: 1,
          p: 2,
          backgroundColor: isOver ? "#f0f4ff" : "#f5f5f5",
          borderRadius: 2,
          border: isOver ? "2px dashed #1976d2" : "2px dashed transparent",
          transition: "all 0.2s ease-in-out",
          overflowY: "auto",
          minHeight: 200,
        }}
      >
        <SortableContext
          items={column.tasks.map((task) => task.id)}
          strategy={verticalListSortingStrategy}
        >
          {column.tasks.length === 0 ? (
            <Typography
              variant="body2"
              color="text.secondary"
              align="center"
              sx={{ mt: 4 }}
            >
              No hay tareas
            </Typography>
          ) : (
            column.tasks.map((task) => (
              <SortableTaskCard
                key={task.id}
                task={task}
                assignee={getAssignee(task.assignee)}
              />
            ))
          )}
        </SortableContext>
      </Box>
    </Box>
  );
}
