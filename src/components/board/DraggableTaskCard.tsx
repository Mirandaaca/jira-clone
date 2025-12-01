import React from "react";
import { CSS } from "@dnd-kit/utilities";
import { Box } from "@mui/material";
import type { TaskCardProps } from "../../types/Task";
import { useSortable } from "@dnd-kit/sortable";
import TaskCard from "../task/TaskCard";

export default function SortableTaskCard({ task, assignee }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <Box ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <TaskCard task={task} assignee={assignee} />
    </Box>
  );
}
