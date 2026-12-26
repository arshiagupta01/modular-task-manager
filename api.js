const initialTasks = [
  { id: 1, title: "Review project requirements", completed: false },
  { id: 2, title: "Prepare weekly report", completed: false },
  { id: 3, title: "Update documentation", completed: false },
  { id: 4, title: "Test application features", completed: false },
  { id: 5, title: "Plan the next sprint", completed: false },
];

let tasks = initialTasks.map((task) => ({ ...task }));

export async function fetchTasks() {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return initialTasks.map((task) => ({ ...task }));
}

export async function getTasks() {
  return tasks.map((task) => ({ ...task }));
}

export async function createTask(taskData) {
  const task = {
    id: Date.now(),
    title: taskData.title,
    completed: Boolean(taskData.completed),
  };
  tasks.push(task);
  return { ...task };
}

export async function deleteTask(taskId) {
  tasks = tasks.filter((task) => task.id !== taskId);
  return true;
}

export async function clearTasks() {
  tasks = [];
  return true;
}
