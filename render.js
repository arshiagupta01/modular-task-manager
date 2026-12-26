export function createTaskElement(task, index, onDelete) {
  const listItem = document.createElement("li");
  const title = document.createElement("span");
  const deleteButton = document.createElement("button");

  title.textContent = task.title;
  deleteButton.textContent = "Delete";
  deleteButton.type = "button";
  deleteButton.dataset.index = String(index);
  deleteButton.addEventListener("click", () => onDelete(index));

  listItem.append(title, deleteButton);
  return listItem;
}

export function renderTasks(taskList, tasks, onDelete) {
  const fragment = document.createDocumentFragment();

  tasks.forEach((task, index) => {
    fragment.appendChild(createTaskElement(task, index, onDelete));
  });

  taskList.replaceChildren(fragment);
}
