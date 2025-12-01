import type { User } from "./Auth";

export interface TaskCardProps {
  task: Task;
  assignee: User | undefined;
}

export enum TaskStatus {
  BACKLOG = "backlog",
  IN_PROGRESS = "in-progress",
  QA = "qa",
  DONE = "done",
}

export enum TaskPriority {
  LOW = "low",
  MEDIUM = "medium",
  HIGH = "high",
  CRITICAL = "critical",
}

export interface Task {
  id: string;
  title: string;
  description: string;
  assignee: string;
  status: TaskStatus;
  createdAt: string;
  priority?: TaskPriority;
  updatedAt?: string;
}

export interface TaskFormData {
  title: string;
  description: string;
  assignee: string;
  priority?: TaskPriority;
}

export interface TaskCardProps {
  task: Task;
  assignee: User | undefined;
}