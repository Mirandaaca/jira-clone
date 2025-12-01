// utils/localStorage.ts

import { CURRENT_USER_KEY, STORAGE_KEY } from "../constants/Board";
import type { User } from "../types/Auth";
import type { Task } from "../types/Task";


/**
 * Guarda las tareas en LocalStorage
 * @param tasks - Array de tareas a guardar
 */
export const saveTasks = (tasks: Task[]): void => {
  try {
    const serialized = JSON.stringify(tasks);
    localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.error("Error guardando tareas en LocalStorage:", error);
  }
};

/**
 * Obtiene las tareas desde LocalStorage
 * @returns Array de tareas o array vacío si no hay datos
 */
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

/**
 * Guarda el usuario actual en LocalStorage
 * @param user - Usuario a guardar como usuario activo
 */
export const saveCurrentUser = (user: User): void => {
  try {
    const serialized = JSON.stringify(user);
    localStorage.setItem(CURRENT_USER_KEY, serialized);
  } catch (error) {
    console.error("Error guardando usuario actual:", error);
  }
};

/**
 * Obtiene el usuario actual desde LocalStorage
 * @returns Usuario actual o null si no hay usuario seleccionado
 */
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

/**
 * Limpia el usuario actual de LocalStorage
 * Útil para implementar "logout" o cambio de usuario
 */
export const clearCurrentUser = (): void => {
  try {
    localStorage.removeItem(CURRENT_USER_KEY);
  } catch (error) {
    console.error("Error limpiando usuario actual:", error);
  }
};

/**
 * Limpia todas las tareas de LocalStorage
 * Útil para resetear el tablero
 */
export const clearAllTasks = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error limpiando tareas:", error);
  }
};

/**
 * Agrega una nueva tarea al LocalStorage
 * @param task - Tarea a agregar
 * @returns Array actualizado de tareas
 */
export const addTask = (task: Task): Task[] => {
  const tasks = loadTasks();
  const updatedTasks = [...tasks, task];
  saveTasks(updatedTasks);
  return updatedTasks;
};

/**
 * Actualiza una tarea existente en LocalStorage
 * @param taskId - ID de la tarea a actualizar
 * @param updates - Objeto con los campos a actualizar
 * @returns Array actualizado de tareas
 */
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

/**
 * Elimina una tarea del LocalStorage
 * @param taskId - ID de la tarea a eliminar
 * @returns Array actualizado de tareas
 */
export const deleteTask = (taskId: string): Task[] => {
  const tasks = loadTasks();
  const updatedTasks = tasks.filter((task) => task.id !== taskId);
  saveTasks(updatedTasks);
  return updatedTasks;
};

/**
 * Genera un ID único para nuevas tareas
 * Usa timestamp + random para evitar colisiones
 * @returns String único que puede usarse como ID
 */
export const generateTaskId = (): string => {
  return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};