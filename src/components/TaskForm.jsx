// src/components/TaskForm.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { saveTaskToLocalStorage } from '../utils/localStorage';

const TaskForm = () => {
  const { user } = useAuth();  // Obtener el usuario actual desde el contexto
  const [taskName, setTaskName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      alert("Debes iniciar sesión primero");
      return;
    }

    const newTask = {
      id: Date.now(),
      name: taskName,
      completed: false,
      author: user.username,  // Usar el nombre del usuario logueado como autor
    };

    saveTaskToLocalStorage(newTask);
    setTaskName('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        placeholder="Nueva tarea"
      />
      <button type="submit">Agregar Tarea</button>
    </form>
  );
};

export default TaskForm;
