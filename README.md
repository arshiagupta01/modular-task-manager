# Modular Task Manager

A clean, modular Task Manager built with vanilla HTML, CSS, and ES6 JavaScript. It separates API communication from DOM manipulation and uses efficient rendering patterns.

## Project Structure

- `index.html` — Markup for the input, status message, and task list.
- `style.css` — Responsive presentation and loading states.
- `api.js` — Handles HTTP requests with `fetch`, `async/await`, and response checks.
- `ui.js` — Manages application state, DOM rendering, event handling, and recovery feedback.

## Key Engineering Patterns

- **Separation of Concerns:** API communication is isolated in `api.js`.
- **Error Handling:** Asynchronous operations use `try/catch` and verify `response.ok`.
- **Efficient Rendering:** `DocumentFragment` and `replaceChildren` minimize DOM updates.
- **Event Delegation:** A single click listener handles dynamically rendered delete buttons.
- **Keyboard Support:** Press Enter in the task field to add a task.

## Run Locally

The app uses ES6 modules, so serve the folder over a local HTTP server:

```powershell
cd D:\DBERT\modular-task-manager
python -m http.server 8000
```

Open `http://localhost:8000` in your browser.
