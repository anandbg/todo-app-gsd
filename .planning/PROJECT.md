# Todo App

## What This Is

A simple, clean to-do application built with vanilla HTML, CSS, and JavaScript. Users can manage their daily tasks — adding, completing, deleting, and filtering them — with all data persisted in the browser's local storage. No backend, no frameworks, just a polished single-page app.

## Core Value

Users can quickly capture and manage tasks without any friction — add a task, check it off, filter what's left, and everything is still there when they come back.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Add new tasks with a text input
- [ ] Mark tasks as complete/incomplete (toggle)
- [ ] Delete individual tasks
- [ ] Filter tasks by status (All / Active / Completed)
- [ ] Persist all tasks in local storage
- [ ] Clear all completed tasks at once
- [ ] Show task count (remaining items)
- [ ] Clean, modern, responsive UI
- [ ] Keyboard support (Enter to add task)

### Out of Scope

- Backend/database — local storage only for v1
- User authentication — single-user browser app
- Due dates/priorities — keep it simple
- Drag-and-drop reordering — nice-to-have but not v1
- Categories/tags — unnecessary complexity for v1
- Dark mode — defer to v2

## Context

- Inspired by TodoMVC but simpler and more opinionated
- Target: works on desktop and mobile browsers
- No build tools needed — just open index.html
- Previously attempted at /Users/anand/todo-app (React/Vite) — this is a fresh vanilla approach

## Constraints

- **Tech stack**: Vanilla HTML, CSS, JavaScript — no frameworks, no build tools
- **Storage**: Browser local storage only — no server
- **Deployment**: Static files — can be served from anywhere (GitHub Pages, file://, etc.)
- **Performance**: Instant load, no dependencies to fetch

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Vanilla JS over React | Simplicity, zero build tools, instant load, educational value | — Pending |
| Local storage over backend | No server needed, works offline, simpler architecture | — Pending |
| Single HTML file approach | Easy to deploy, share, and understand | — Pending |

---
*Last updated: 2026-02-10 after initialization*
