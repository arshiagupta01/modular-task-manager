import {
  fetchTasks,
  createTask,
  deleteTask as deleteTaskFromApi,
  clearTasks as clearTasksFromApi,
} from "./api.js";
import { renderTasks } from "./render.js";

const taskInput = document.querySelector("#task-input");
const addButton = document.querySelector("#add-btn");
const refreshButton = document.querySelector("#refresh-btn");
const clearButton = document.querySelector("#clear-btn");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const statusMessage = document.querySelector("#status-message");

let tasks = [];

function render() {
  taskCount.textContent = `Total Tasks: ${tasks.length}`;
  clearButton.disabled = tasks.length === 0;
  renderTasks(taskList, tasks);
}

async function fetchAndReplaceTasks() {
  refreshButton.disabled = true;
  statusMessage.textContent = "Loading tasks...";

  try {
    const fetchedTasks = await fetchTasks();
    tasks = fetchedTasks;
    statusMessage.textContent = "";
    render();
  } catch (error) {
    console.error("Failed to fetch tasks:", error);
    statusMessage.textContent = "Could not load tasks. Please try again.";
  } finally {
    refreshButton.disabled = false;
  }
}

async function initialize() {
  await fetchAndReplaceTasks();
}

async function addTask() {
  const title = taskInput.value.trim();
  if (!title) return;

  addButton.disabled = true;
  statusMessage.textContent = "";

  try {
    const newTask = await createTask({ title, completed: false });
    tasks.push(newTask);
    taskInput.value = "";
    render();
  } catch (error) {
    console.error("Failed to add task:", error);
    statusMessage.textContent = "Could not add task. Please try again.";
  } finally {
    addButton.disabled = false;
  }
}

async function deleteTask(index) {
  const task = tasks[index];
  if (!task) return;

  statusMessage.textContent = "";

  try {
    await deleteTaskFromApi(task.id);
    tasks.splice(index, 1);
    render();
  } catch (error) {
    console.error("Failed to delete task:", error);
    statusMessage.textContent = "Could not delete task. Please try again.";
  }
}

async function clearAll() {
  clearButton.disabled = true;
  statusMessage.textContent = "";

  try {
    await clearTasksFromApi();
    tasks = [];
    render();
  } catch (error) {
    console.error("Failed to clear tasks:", error);
    statusMessage.textContent = "Could not clear tasks. Please try again.";
  }
}

addButton.addEventListener("click", addTask);
refreshButton.addEventListener("click", fetchAndReplaceTasks);
clearButton.addEventListener("click", clearAll);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});

taskList.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const deleteButton = event.target.closest("button[data-index]");
  if (!deleteButton || !taskList.contains(deleteButton)) return;

  deleteTask(Number(deleteButton.dataset.index));
});

document.addEventListener("DOMContentLoaded", initialize);
