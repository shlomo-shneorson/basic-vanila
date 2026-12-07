const KEY_STORAGE = "todos";

export const getToLocalStorage = () => {
  return JSON.parse(localStorage.getItem(KEY_STORAGE));
};

export const saveToLocalStorage = (todos) => {
  localStorage.setItem(KEY_STORAGE, JSON.stringify(todos));
};
