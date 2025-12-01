export enum UserRole {
  DEVELOPER = "developer",
  QA = "qa",
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  color?: string; 
}

export interface ValidationError {
  allowed: boolean;
  message?: string;
}