// src/utils/localStorage.js

export const saveTaskToLocalStorage = (task) => {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

export const getTasksFromLocalStorage = () => {
  return JSON.parse(localStorage.getItem('tasks')) || [];
};

export const markTaskAsCompleted = (taskId) => {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  const updatedTasks = tasks.map((task) =>
    task.id === taskId ? { ...task, completed: true } : task
  );
  localStorage.setItem('tasks', JSON.stringify(updatedTasks));
};
