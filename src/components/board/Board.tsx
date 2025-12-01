import React, { useState } from "react";
import {
  DndContext,
  type DragEndEvent,
  DragOverlay,
  type DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { Box, Alert, Snackbar } from "@mui/material";

import { useTasks } from "../../hooks/useTasks";
import { USERS } from "../../constants/Board";
import { TaskStatus, type Task } from "../../types/Task";
import TaskCard from "../task/TaskCard";
import Column from "./Column";

export default function KanbanBoard() {
  const { columns, currentUser, error, moveTask, clearError } = useTasks();

  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const taskId = active.id as string;

    const task = columns
      .flatMap((col) => col.tasks)
      .find((t) => t.id === taskId);

    if (task) {
      setActiveTask(task);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);
    if (!over) return;
    const taskId = active.id as string;
    const newStatus = over.id as TaskStatus;
    moveTask(taskId, newStatus);
  };

  const handleCloseError = () => {
    clearError();
  };

  const getAssignee = (assigneeId: string) => {
    return USERS.find((user) => user.id === assigneeId);
  };

  return (
    <>
      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        {/* Contenedor principal del board */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            p: 3,
            height: "calc(100vh - 64px)",
            overflowX: "auto",
          }}
        >
          {/* Renderizar cada columna */}
          {columns.map((column) => (
            <Column key={column.id} column={column} users={USERS} />
          ))}
        </Box>

        <DragOverlay>
          {activeTask ? (
            <Box sx={{ opacity: 0.8, transform: "rotate(-2deg)" }}>
              <TaskCard
                task={activeTask}
                assignee={getAssignee(activeTask.assignee)}
              />
            </Box>
          ) : null}
        </DragOverlay>
      </DndContext>

      {/* Snackbar para mostrar errores de validación */}
      <Snackbar
        open={!!error}
        autoHideDuration={4000}
        onClose={handleCloseError}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseError}
          severity="error"
          variant="filled"
          sx={{ width: "100%" }}
        >
          {error}
        </Alert>
      </Snackbar>
    </>
  );
}
