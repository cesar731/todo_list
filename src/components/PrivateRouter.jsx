// src/components/PrivateRouter.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRouter = ({ children }) => {
  const { user } = useAuth(); // Obtener el estado del usuario desde el contexto

  if (!user) {
    // Si no hay usuario autenticado, redirige al login
    return <Navigate to="/login" />;
  }

  // Si el usuario está autenticado, renderiza los hijos (la página de tareas)
  return children;
};

export default PrivateRouter;
