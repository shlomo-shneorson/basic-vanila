import { getIdFromUrl } from "./router.js";
import {
  createTask,
  deleteTask,
  editTask,
  getTaskById,
} from "./taskConotrollers.js";
import { getToLocalStorage, saveToLocalStorage } from "./utils.js";

let todos = getToLocalStorage() || [];
let filterString = "";

const createTaskCard = (t, isSidebar = false) => {
  const cardMain = document.createElement("div");
  cardMain.classList.add("card", "task-card");

  cardMain.innerHTML = `
    <div class="task-card-header border-bottom pb-3">
      <h6 class="task-name mb-0">${t.name}</h6>
      <div class="task-actions">
        <a class="action-btn view-btn" href="details.html?id=${t.id}" title="details">←</a>
        <button class="action-btn delete-btn" type="button" title="delete">✕</button>
      </div>
    </div>
    <p class="task-desc">${t.description}</p>
    <div class="task-footer">
      <span class="task-date">${new Date(t.createdAt).toLocaleDateString("he-IL")}</span>
    </div>
  `;

  const deleteBtn = cardMain.querySelector(".delete-btn");
  if (deleteBtn) {
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      todos = deleteTask(todos, t.id);
      saveToLocalStorage(todos);
      renderTaskToUi();
    });
  }

  if (isSidebar) {
    cardMain.addEventListener("click", () => {
      window.location.href = `details.html?id=${t.id}`;
    });
  }

  return cardMain;
};

const renderTaskToUi = () => {
  const todosContainer = document.getElementById("todos");
  const sideBar = document.getElementById("sidebar");

  if (!todosContainer && !sideBar) return;

  const sortedTodos = [...todos].sort((a, b) => a.createdAt - b.createdAt);

  const todosToPrint = filterString
    ? sortedTodos.filter((t) =>
        t.name.toLowerCase().startsWith(filterString.toLowerCase()),
      )
    : sortedTodos;

  if (todosContainer) {
    todosContainer.innerHTML = "";
    const mainTasks = todosToPrint.map((t) => createTaskCard(t, false));
    todosContainer.append(...mainTasks);
  }

  if (sideBar) {
    sideBar.innerHTML = "";
    const sidebarTasks = sortedTodos.map((t) => createTaskCard(t, true));
    sideBar.append(...sidebarTasks);
  }
};

const form = document.getElementById("createTask");
if (form) {
  form.addEventListener("submit", (e) => {
    createTask(todos, form, e);
  });
}

const detailsCard = document.getElementById("detailsCard");
if (detailsCard) {
  const cardHeader = detailsCard.querySelector("#detailsCardHeader");
  const cardBody = detailsCard.querySelector("#detailsCardBody");
  const editBtnDiv = detailsCard.querySelector("#editButtonDive");
  const id = getIdFromUrl();
  const task = getTaskById(id);

  if (task) {
    editBtnDiv.innerHTML = `<a class="btn btn-outline-dark" href="edit.html?id=${id}">Edit</a>`;
    cardHeader.textContent = task.name;
    cardBody.innerHTML = `
      <p><strong>Name:</strong> ${task.name}</p>
      <p><strong>Description:</strong> ${task.description}</p>
      <p><strong>Details:</strong> ${task.details}</p>
      <p class="text-muted small">${new Date(task.createdAt).toLocaleDateString("he-IL")}</p>
    `;
  }
}

const editForm = document.getElementById("editTask");
if (editForm) {
  const id = getIdFromUrl();
  const oldTask = getTaskById(id);

  if (oldTask) {
    editForm.elements.name.value = oldTask.name;
    editForm.elements.description.value = oldTask.description;
    editForm.elements.details.value = oldTask.details;

    editForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const newTask = {
        id: oldTask.id,
        name: e.target.elements.name.value,
        description: e.target.elements.description.value,
        details: e.target.elements.details.value,
        createdAt: oldTask.createdAt,
      };
      todos = editTask(todos, newTask);
      saveToLocalStorage(todos);
      window.location.replace("index.html");
    });
  }
}

const filterInput = document.getElementById("taskFilter");
if (filterInput) {
  filterInput.addEventListener("input", (e) => {
    filterString = e.target.value;
    renderTaskToUi();
  });
}

renderTaskToUi();
