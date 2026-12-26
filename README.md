# Modular Task Manager

A clean, modular Task Manager built with vanilla HTML, CSS, and ES6 JavaScript. It separates application state, DOM rendering, and data operations.

## Project Structure

- `index.html` — Markup and the ES module entry point.
- `style.css` — Responsive presentation and loading states.
- `api.js` — Handles task data operations.
- `render.js` — Creates and updates DOM elements for the task list.
- `app.js` — Manages application state, imports modules, and coordinates user events.

## Key Engineering Patterns

- **Modern DOM Architecture:** `app.js` coordinates state and events; `render.js` is responsible only for DOM rendering.
- **ES Modules:** The browser loads `app.js` with `type="module"` and imports `render.js` and `api.js`.
- **Event Delegation:** A single click listener handles dynamically rendered delete buttons.
- **Efficient Rendering:** `DocumentFragment` and `replaceChildren` minimize DOM updates.
- **Keyboard Support:** Press Enter in the task field to add a task.

## State-Driven UI

- `tasks` is the single source of truth in `app.js`.
- `render()` updates `#task-count`, enables or disables `#clear-btn`, and rebuilds the task list.
- Delete operations remove a task by index and call `render()` again.
- Clear All resets `tasks` to an empty array and immediately re-renders the UI.

## Asynchronous Fetch Lifecycle

- Initial page load calls `fetchTasks()` before the first render.
- The Refresh button calls `fetchTasks()` again.
- Replace mode sets `tasks = fetchedTasks`, removing tasks that are no longer in the fetched snapshot.
- To append fetched tasks instead, merge by unique ID:

```javascript
const existingIds = new Set(tasks.map((task) => task.id));
tasks = tasks.concat(
  fetchedTasks.filter((task) => !existingIds.has(task.id))
);
render();
```

## Event Delegation

- Delete buttons store their state position with `data-index`.
- `app.js` registers one click listener on `#task-list`.
- The listener reads `button.dataset.index`, converts it to a number, and calls `deleteTask(index)`.
- This avoids adding a new click listener to every rendered button and keeps re-renders scalable.

## Run Locally

The app uses ES6 modules, so serve the folder over a local HTTP server:

```powershell
cd D:\DBERT\modular-task-manager
python -m http.server 8000
```

Open `http://localhost:8000` in your browser.
