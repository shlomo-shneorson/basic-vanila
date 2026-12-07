export const getIdFromUrl = () => {
  const queryString = window.location.search;
  if (queryString) {
    const urlParams = new URLSearchParams(queryString);
    const taskId = urlParams.get("id");
    return taskId;
  }
  return null;
};
