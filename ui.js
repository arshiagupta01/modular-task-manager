import { getTasks, createTask, deleteTask } from "./api.js";

const taskInput = document.querySelector("#task-input");
const addButton = document.querySelector("#add-btn");
const taskList = document.querySelector("#task-list");
const statusMessage = document.querySelector("#status-message");

let tasks = [];

function renderTasks() {
  const fragment = document.createDocumentFragment();

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    const textSpan = document.createElement("span");
    const deleteButton = document.createElement("button");

    textSpan.textContent = task.title;
    deleteButton.textContent = "Delete";
    deleteButton.type = "button";
    deleteButton.dataset.index = String(index);

    li.append(textSpan, deleteButton);
    fragment.appendChild(li);
  });

  taskList.replaceChildren(fragment);
}

async function initialize() {
  try {
    statusMessage.textContent = "";
    tasks = await getTasks();
    renderTasks();
  } catch (error) {
    console.error("Failed to load tasks:", error);
    statusMessage.textContent = "Could not load tasks. Please try again.";
  }
}

async function addTask() {
  const title = taskInput.value.trim();
  if (!title) return;

  addButton.disabled = true;
  statusMessage.textContent = "";

  try {
    const newTask = await createTask({ title, completed: false });
    tasks.push({ id: newTask.id ?? Date.now(), title });
    taskInput.value = "";
    renderTasks();
  } catch (error) {
    console.error("Failed to add task:", error);
    statusMessage.textContent = "Could not add task. Please try again.";
  } finally {
    addButton.disabled = false;
  }
}

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});

taskList.addEventListener("click", async (event) => {
  if (!(event.target instanceof HTMLButtonElement)) return;
  const index = Number(event.target.dataset.index);
  const task = tasks[index];
  if (!task) return;

  const originalText = event.target.textContent;
  event.target.textContent = "Loading...";
  event.target.disabled = true;
  statusMessage.textContent = "";

  try {
    await deleteTask(task.id);
    tasks.splice(index, 1);
    renderTasks();
  } catch (error) {
    console.error("Failed to delete task:", error);
    statusMessage.textContent = "Could not delete task. Please try again.";
    event.target.textContent = originalText;
    event.target.disabled = false;
  }
});

document.addEventListener("DOMContentLoaded", initialize);
