export function createTaskElement(task, index) {
  const listItem = document.createElement("li");
  const title = document.createElement("span");
  const deleteButton = document.createElement("button");

  title.textContent = task.title;
  deleteButton.textContent = "Delete";
  deleteButton.type = "button";
  deleteButton.dataset.index = String(index);

  listItem.append(title, deleteButton);
  return listItem;
}

export function renderTasks(taskList, tasks) {
  const fragment = document.createDocumentFragment();

  tasks.forEach((task, index) => {
    fragment.appendChild(createTaskElement(task, index));
  });

  taskList.replaceChildren(fragment);
}
