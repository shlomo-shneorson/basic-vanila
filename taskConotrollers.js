import { getToLocalStorage, saveToLocalStorage } from "./utils.js";

export const createTask = (todos, form, e) => {
  e.preventDefault();
  const formData = new FormData(form);

  const task = {
    id: crypto.randomUUID(),
    name: formData.get("name"),
    description: formData.get("description"),
    details: formData.get("details"),
    createdAt: Date.now(),
  };
  todos.push(task);
  saveToLocalStorage(todos);
  form.reset();
  window.location.href = "/";
};

export const deleteTask = (todos, id) => {
  return todos.filter((t) => t.id !== id);
};

export const getTaskById = (id) => {
  const tasks = getToLocalStorage() || [];
  return tasks.find((t) => t.id === id) || null;
};

export const editTask = (todos, newTask) => {
  const oldTaskIndex = todos.findIndex((t) => t.id === newTask.id);
  if (oldTaskIndex !== -1) {
    todos[oldTaskIndex] = newTask;
  }
  return todos;
};
