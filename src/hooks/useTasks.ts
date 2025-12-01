import { useState, useCallback, useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage";
import { generateTaskId } from "../utils/localStorage";
import { validateTaskMovement } from "../utils/validation";
import type { User } from "../types/Auth";
import {
  COLUMNS_CONFIG,
  CURRENT_USER_KEY,
  STORAGE_KEY,
} from "../constants/Board";
import { TaskStatus, type Task, type TaskFormData } from "../types/Task";
import type { Column } from "../types/Board";

export function useTasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>(STORAGE_KEY, []);

  const [currentUser, setCurrentUser] = useLocalStorage<User | null>(
    CURRENT_USER_KEY,
    null
  );

  const [error, setError] = useState<string | null>(null);

  const createTask = useCallback(
    (formData: TaskFormData) => {
      const newTask: Task = {
        id: generateTaskId(),
        title: formData.title.trim(),
        description: formData.description.trim(),
        assignee: formData.assignee,
        status: TaskStatus.BACKLOG,
        createdAt: new Date().toISOString(),
        priority: formData.priority,
        updatedAt: new Date().toISOString(),
      };

      setTasks((prevTasks) => [...prevTasks, newTask]);
      setError(null);

      return newTask;
    },
    [setTasks]
  );

  const moveTask = useCallback(
    (taskId: string, newStatus: TaskStatus): boolean => {
      // Verificar que haya un usuario seleccionado
      if (!currentUser) {
        setError("Debes seleccionar un usuario para mover tareas");
        return false;
      }

      // Encontrar la tarea
      const task = tasks.find((t) => t.id === taskId);
      if (!task) {
        setError("Tarea no encontrada");
        return false;
      }

      // Validar el movimiento según el rol del usuario
      const validation = validateTaskMovement(
        currentUser.role,
        task.status,
        newStatus
      );

      if (!validation.allowed) {
        setError(validation.message || "Movimiento no permitido");
        return false;
      }

      setTasks((prevTasks) =>
        prevTasks.map((t) =>
          t.id === taskId
            ? { ...t, status: newStatus, updatedAt: new Date().toISOString() }
            : t
        )
      );
      setError(null);
      return true;
    },
    [currentUser, tasks, setTasks]
  );

  const updateTask = useCallback(
    (taskId: string, updates: Partial<Task>) => {
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task.id === taskId
            ? { ...task, ...updates, updatedAt: new Date().toISOString() }
            : task
        )
      );
    },
    [setTasks]
  );

  const deleteTask = useCallback(
    (taskId: string) => {
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
    },
    [setTasks]
  );

  const changeCurrentUser = useCallback(
    (user: User | null) => {
      setCurrentUser(user);
      setError(null);
    },
    [setCurrentUser]
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const columns: Column[] = useMemo(() => {
    return COLUMNS_CONFIG.map((config) => ({
      id: config.id,
      title: config.title,
      tasks: tasks.filter((task) => task.status === config.id),
    }));
  }, [tasks]);

  const searchTasks = useCallback(
    (searchTerm: string): Task[] => {
      if (!searchTerm.trim()) return tasks;

      const term = searchTerm.toLowerCase();
      return tasks.filter(
        (task) =>
          task.title.toLowerCase().includes(term) ||
          task.description.toLowerCase().includes(term)
      );
    },
    [tasks]
  );

  const getTasksByAssignee = useCallback(
    (assigneeId: string): Task[] => {
      return tasks.filter((task) => task.assignee === assigneeId);
    },
    [tasks]
  );

  return {
    tasks,
    currentUser,
    columns,
    error,

    createTask,
    moveTask,
    updateTask,
    deleteTask,
    changeCurrentUser,
    clearError,

    searchTasks,
    getTasksByAssignee,
  };
}
