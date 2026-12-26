import { getTasks, createTask, deleteTask as deleteTaskFromApi } from "./api.js";
import { renderTasks } from "./render.js";

const taskInput = document.querySelector("#task-input");
const addButton = document.querySelector("#add-btn");
const taskList = document.querySelector("#task-list");
const statusMessage = document.querySelector("#status-message");

let tasks = [];

function render() {
  renderTasks(taskList, tasks, deleteTask);
}

async function initialize() {
  try {
    statusMessage.textContent = "";
    tasks = await getTasks();
    render();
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

addButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});

document.addEventListener("DOMContentLoaded", initialize);
