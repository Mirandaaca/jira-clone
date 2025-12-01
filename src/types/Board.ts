import type { User, UserRole } from "./Auth";
import type { Task, TaskStatus } from "./Task";

export interface Column {
  id: TaskStatus;
  title: string;
  tasks: Task[];
}

export interface ColumnProps {
  column: Column;
  users: User[];
}

export type AllowedMovements = {
  [key in UserRole]: {
    [key in TaskStatus]?: TaskStatus[];
  };
};

export interface AppState {
  tasks: Task[];
  currentUser: User | null;
}