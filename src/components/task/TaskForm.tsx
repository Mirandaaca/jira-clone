import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Alert,
} from "@mui/material";
import { TaskPriority, type TaskFormData } from "../../types/Task";
import type { User } from "../../types/Auth";
import { validateTaskForm } from "../../utils/validation";
import { PRIORITY_CONFIG } from "../../constants/Board";

interface TaskFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (formData: TaskFormData) => void;
  users: User[];
}

export default function TaskForm({
  open,
  onClose,
  onSubmit,
  users,
}: TaskFormProps) {
  const [formData, setFormData] = useState<TaskFormData>({
    title: "",
    description: "",
    assignee: "",
    priority: TaskPriority.MEDIUM,
  });
  const [errors, setErrors] = useState<string[]>([]);
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors([]);
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = () => {
    // Validar formulario
    const validation = validateTaskForm(
      formData.title,
      formData.description,
      formData.assignee
    );

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    onSubmit(formData);
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      assignee: "",
      priority: TaskPriority.MEDIUM,
    });
    setErrors([]);
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Crear Nueva Tarea</DialogTitle>

      <DialogContent>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
          {/* Mostrar errores de validación */}
          {errors.length > 0 && (
            <Alert severity="error">
              {errors.map((error, index) => (
                <div key={index}>{error}</div>
              ))}
            </Alert>
          )}

          <TextField
            label="Título"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            fullWidth
            required
            placeholder="Ej: Implementar login de usuarios"
          />

          <TextField
            label="Descripción"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            fullWidth
            required
            multiline
            rows={4}
            placeholder="Describe los detalles de la tarea..."
          />

          <FormControl fullWidth required>
            <InputLabel>Asignar a</InputLabel>
            <Select
              value={formData.assignee}
              label="Asignar a"
              onChange={(e) => handleSelectChange("assignee", e.target.value)}
            >
              <MenuItem value="">
                <em>Selecciona un usuario</em>
              </MenuItem>
              {users.map((user) => (
                <MenuItem key={user.id} value={user.id}>
                  {user.name} ({user.role.toUpperCase()})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Prioridad</InputLabel>
            <Select
              value={formData.priority || ""}
              label="Prioridad"
              onChange={(e) =>
                handleSelectChange("priority", e.target.value as TaskPriority)
              }
            >
              {Object.entries(PRIORITY_CONFIG).map(([key, config]) => (
                <MenuItem key={key} value={key}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        backgroundColor: config.color,
                      }}
                    />
                    {config.label}
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} color="inherit">
          Cancelar
        </Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          Crear Tarea
        </Button>
      </DialogActions>
    </Dialog>
  );
}
