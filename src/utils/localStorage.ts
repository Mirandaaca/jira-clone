import { CURRENT_USER_KEY, STORAGE_KEY } from "../constants/Board";
import type { User } from "../types/Auth";
import type { Task } from "../types/Task";

export const saveTasks = (tasks: Task[]): void => {
  try {
    const serialized = JSON.stringify(tasks);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.error("Error guardando tareas en LocalStorage:", error);
  }
};

export const loadTasks = (): Task[] => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    
    // Si no hay datos, retornar array vacío
    if (serialized === null) {
      return [];
    }
    
    return JSON.parse(serialized) as Task[];
  } catch (error) {
    console.error("Error cargando tareas desde LocalStorage:", error);
    return [];
  }
};

export const saveCurrentUser = (user: User): void => {
  try {
    const serialized = JSON.stringify(user);
    localStorage.setItem(CURRENT_USER_KEY, serialized);
  } catch (error) {
    console.error("Error guardando usuario actual:", error);
  }
};

export const loadCurrentUser = (): User | null => {
  try {
    const serialized = localStorage.getItem(CURRENT_USER_KEY);
    
    if (serialized === null) {
      return null;
    }
    
    return JSON.parse(serialized) as User;
  } catch (error) {
    console.error("Error cargando usuario actual:", error);
    return null;
  }
};

export const clearCurrentUser = (): void => {
  try {
    localStorage.removeItem(CURRENT_USER_KEY);
  } catch (error) {
    console.error("Error limpiando usuario actual:", error);
  }
};

export const clearAllTasks = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error limpiando tareas:", error);
  }
};

export const addTask = (task: Task): Task[] => {
  const tasks = loadTasks();
  const updatedTasks = [...tasks, task];
  saveTasks(updatedTasks);
  return updatedTasks;
};

export const updateTask = (taskId: string, updates: Partial<Task>): Task[] => {
  const tasks = loadTasks();
  const updatedTasks = tasks.map((task) =>
    task.id === taskId
      ? { ...task, ...updates, updatedAt: new Date().toISOString() }
      : task
  );
  saveTasks(updatedTasks);
  return updatedTasks;
};

export const deleteTask = (taskId: string): Task[] => {
  const tasks = loadTasks();
  const updatedTasks = tasks.filter((task) => task.id !== taskId);
  saveTasks(updatedTasks);
  return updatedTasks;
};

export const generateTaskId = (): string => {
  return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};