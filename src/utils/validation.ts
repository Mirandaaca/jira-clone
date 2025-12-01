import { ALLOWED_MOVEMENTS, ERROR_MESSAGES } from "../constants/Board";
import { UserRole, type ValidationError } from "../types/Auth";
import { TaskStatus } from "../types/Task";

export const validateTaskMovement = (
  userRole: UserRole,
  fromStatus: TaskStatus,
  toStatus: TaskStatus
): ValidationError => {
  // Si el origen y destino son iguales, no hay movimiento real
  if (fromStatus === toStatus) {
    return {
      allowed: true,
    };
  }

  // Obtener los movimientos permitidos para este rol desde el estado actual
  const allowedDestinations = ALLOWED_MOVEMENTS[userRole][fromStatus] || [];

  // Verificar si el destino está en la lista de destinos permitidos
  const isAllowed = allowedDestinations.includes(toStatus);

  if (!isAllowed) {
    // Generar mensaje de error específico según el caso
    let message = ERROR_MESSAGES.UNAUTHORIZED_MOVE;

    if (userRole === UserRole.DEVELOPER && fromStatus === TaskStatus.QA) {
      message = ERROR_MESSAGES.DEVELOPER_CANNOT_MOVE_FROM_QA;
    } else if (
      userRole === UserRole.QA &&
      (fromStatus === TaskStatus.BACKLOG || fromStatus === TaskStatus.IN_PROGRESS)
    ) {
      message = ERROR_MESSAGES.QA_CANNOT_MOVE_FROM_BACKLOG;
    } else if (isBackwardMovement(fromStatus, toStatus)) {
      message = ERROR_MESSAGES.BACKWARD_MOVEMENT;
    }

    return {
      allowed: false,
      message,
    };
  }

  return {
    allowed: true,
  };
};

export const isBackwardMovement = (
  fromStatus: TaskStatus,
  toStatus: TaskStatus
): boolean => {
  // Definir el orden del flujo de trabajo
  const workflowOrder = [
    TaskStatus.BACKLOG,
    TaskStatus.IN_PROGRESS,
    TaskStatus.QA,
    TaskStatus.DONE,
  ];

  const fromIndex = workflowOrder.indexOf(fromStatus);
  const toIndex = workflowOrder.indexOf(toStatus);

  return toIndex < fromIndex;
};

export const getRoleDisplayName = (role: UserRole): string => {
  const roleNames = {
    [UserRole.DEVELOPER]: "Desarrollador",
    [UserRole.QA]: "QA Tester",
  };
  return roleNames[role];
};

export const getStatusDisplayName = (status: TaskStatus): string => {
  const statusNames = {
    [TaskStatus.BACKLOG]: "Backlog",
    [TaskStatus.IN_PROGRESS]: "En Progreso",
    [TaskStatus.QA]: "QA",
    [TaskStatus.DONE]: "Completado",
  };
  return statusNames[status];
};

export const validateTaskForm = (
  title: string,
  description: string,
  assignee: string
): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Validar título
  if (!title || title.trim().length === 0) {
    errors.push("El título es obligatorio");
  } else if (title.trim().length < 3) {
    errors.push("El título debe tener al menos 3 caracteres");
  } else if (title.length > 100) {
    errors.push("El título no puede exceder 100 caracteres");
  }

  if (!description || description.trim().length === 0) {
    errors.push("La descripción es obligatoria");
  } else if (description.trim().length < 10) {
    errors.push("La descripción debe tener al menos 10 caracteres");
  } else if (description.length > 500) {
    errors.push("La descripción no puede exceder 500 caracteres");
  }

  if (!assignee || assignee.trim().length === 0) {
    errors.push("Debes asignar la tarea a un usuario");
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};