import React from "react";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useTasks } from "./hooks/useTasks";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/layout/Layout";
import KanbanBoard from "./components/board/Board";
import Login from "./components/auth/Login";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
  },
});

function App() {
  const { currentUser } = useTasks();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          {/* Ruta de login */}
          <Route
            path="/login"
            element={
              currentUser ? (
                // Si ya está logueado, redirigir a /board
                <Navigate to="/board" replace />
              ) : (
                <Login />
              )
            }
          />

          {/* Ruta del board */}
          <Route
            path="/board"
            element={
              <ProtectedRoute>
                <Layout>
                  <KanbanBoard />
                </Layout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/"
            element={
              <Navigate to={currentUser ? "/board" : "/login"} replace />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;