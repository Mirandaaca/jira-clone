import { UserRole, type User } from "../types/Auth";
import type { AllowedMovements } from "../types/Board";
import { TaskPriority, TaskStatus } from "../types/Task";

export const STORAGE_KEY = "kanban_tasks";

export const CURRENT_USER_KEY = "kanban_current_user";

export const USERS: User[] = [
  {
    id: "1",
    name: "Juan Pérez",
    email: "juan.perez@company.com",
    role: UserRole.DEVELOPER,
    avatar: "JP",
    color: "#3f51b5",
  },
  {
    id: "2",
    name: "María García",
    email: "maria.garcia@company.com",
    role: UserRole.DEVELOPER,
    avatar: "MG",
    color: "#4caf50",
  },
  {
    id: "3",
    name: "Carlos Rodríguez",
    email: "carlos.rodriguez@company.com",
    role: UserRole.DEVELOPER,
    avatar: "CR",
    color: "#ff9800",
  },
  {
    id: "4",
    name: "Ana Martínez",
    email: "ana.martinez@company.com",
    role: UserRole.QA,
    avatar: "AM",
    color: "#e91e63",
  },
  {
    id: "5",
    name: "Luis Fernández",
    email: "luis.fernandez@company.com",
    role: UserRole.QA,
    avatar: "LF",
    color: "#9c27b0",
  },
];


export const COLUMNS_CONFIG = [
  {
    id: TaskStatus.BACKLOG,
    title: "Backlog",
    color: "#90caf9",
  },
  {
    id: TaskStatus.IN_PROGRESS,
    title: "In Progress",
    color: "#ffb74d", 
  },
  {
    id: TaskStatus.QA,
    title: "QA",
    color: "#ce93d8",
  },
  {
    id: TaskStatus.DONE,
    title: "Done",
    color: "#81c784",
  },
];

export const ALLOWED_MOVEMENTS: AllowedMovements = {
  [UserRole.DEVELOPER]: {
    [TaskStatus.BACKLOG]: [TaskStatus.IN_PROGRESS],
    [TaskStatus.IN_PROGRESS]: [TaskStatus.QA],
    [TaskStatus.QA]: [],
    [TaskStatus.DONE]: [],
  },
  [UserRole.QA]: {
    [TaskStatus.BACKLOG]: [],
    [TaskStatus.IN_PROGRESS]: [],
    [TaskStatus.QA]: [TaskStatus.DONE],
    [TaskStatus.DONE]: [],
  },
};

export const ERROR_MESSAGES = {
  UNAUTHORIZED_MOVE: "No tienes permisos para mover esta tarea a esa columna",
  DEVELOPER_CANNOT_MOVE_FROM_QA: "Los desarrolladores no pueden mover tareas desde QA",
  QA_CANNOT_MOVE_FROM_BACKLOG: "QA no puede mover tareas desde Backlog o In Progress",
  BACKWARD_MOVEMENT: "No se permite mover tareas hacia atrás en el flujo",
  NO_USER_SELECTED: "Debes seleccionar un usuario para realizar movimientos",
};

export const PRIORITY_CONFIG = {
  [TaskPriority.LOW]: {
    label: "Baja",
    color: "#757575",
  },
  [TaskPriority.MEDIUM]: {
    label: "Media",
    color: "#2196f3",
  },
  [TaskPriority.HIGH]: {
    label: "Alta",
    color: "#ff9800",
  },
  [TaskPriority.CRITICAL]: {
    label: "Crítica",
    color: "#f44336",
  },
};

export const SIDEBAR_ITEMS = [
  { id: "board", label: "Board", icon: "dashboard" },
  { id: "backlog", label: "Backlog", icon: "view_list" },
  { id: "reports", label: "Reports", icon: "bar_chart" },
  { id: "issues", label: "Issues", icon: "bug_report" },
  { id: "settings", label: "Settings", icon: "settings" },
];