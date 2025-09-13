// src/components/TaskItem.jsx
import React from 'react';
import { motion } from 'framer-motion'; // Para animaciones
import { markTaskAsCompleted } from '../utils/localStorage';

const TaskItem = ({ task }) => {
  const handleComplete = () => {
    markTaskAsCompleted(task.id);
  };

  return (
    <motion.li
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex justify-between items-center p-2"
    >
      <span>{task.name} - {task.completed ? 'Completada' : 'Pendiente'}</span>
      <button onClick={handleComplete} className="text-blue-600">
        Marcar como completada
      </button>
    </motion.li>
  );
};

export default TaskItem;
