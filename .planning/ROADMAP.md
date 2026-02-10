# Roadmap: Todo App

## Overview

A simple to-do app built in 3 quick phases: core task management with persistence and styling, then filtering and polish features, then responsive design and final hardening. Each phase delivers a usable, independently verifiable increment.

## Phases

- [ ] **Phase 1: Core Todo** - Add, complete, delete tasks with local storage and clean styling
- [ ] **Phase 2: Filters & Polish** - Filter by status, clear completed, task count, empty state
- [ ] **Phase 3: Responsive & Final** - Mobile-friendly responsive design, accessibility, final polish

## Phase Details

### Phase 1: Core Todo
**Goal**: User can add tasks, check them off, delete them, and everything persists across page reloads — with a clean, modern visual design
**Depends on**: Nothing (first phase)
**Requirements**: TASK-01, TASK-02, TASK-03, PERS-01, PERS-02, UI-01, UI-03, UI-05
**Success Criteria** (what must be TRUE):
  1. User types a task and presses Enter — the task appears in the list immediately
  2. User clicks the checkbox next to a task — it toggles between complete (strikethrough) and active
  3. User clicks the delete button — the task is removed from the list
  4. User refreshes the page — all tasks are still there, restored from local storage
  5. The input field is focused on page load — user can start typing immediately
  6. The app looks clean and modern with proper spacing, fonts, and visual hierarchy
**Plans**: 2 plans

Plans:
- [ ] 01-01-PLAN.md -- HTML structure, CSS styling, and base layout (index.html + styles.css)
- [ ] 01-02-PLAN.md -- JavaScript app logic: add/complete/delete tasks, local storage, event handlers (app.js)

### Phase 2: Filters & Polish
**Goal**: User can filter their task list by status, clear all completed tasks at once, see how many tasks remain, and get helpful feedback when the list is empty
**Depends on**: Phase 1
**Requirements**: TASK-04, FILT-01, FILT-02, UI-04
**Success Criteria** (what must be TRUE):
  1. User clicks "Active" filter — only incomplete tasks are shown
  2. User clicks "Completed" filter — only completed tasks are shown
  3. User clicks "All" filter — all tasks are shown
  4. The active task count updates in real time as tasks are added/completed/deleted
  5. User clicks "Clear completed" — all completed tasks are removed at once
  6. When no tasks exist, a friendly empty state message is displayed
**Plans**: 1 plan

Plans:
- [ ] 02-01-PLAN.md -- Filter buttons, active count, clear completed, empty state message

### Phase 3: Responsive & Final
**Goal**: App works beautifully on mobile devices and meets accessibility standards — ready to ship
**Depends on**: Phase 2
**Requirements**: UI-02
**Success Criteria** (what must be TRUE):
  1. App looks great on screens from 320px to 1920px wide
  2. Touch targets (buttons, checkboxes) are at least 44x44px on mobile
  3. All interactive elements are keyboard-accessible (Tab, Enter, Space)
  4. Color contrast meets WCAG AA standards
  5. App loads instantly with no external dependencies
**Plans**: 1 plan

Plans:
- [ ] 03-01-PLAN.md -- Media queries, touch targets, keyboard navigation, contrast check, final review

## Progress

**Execution Order:**
Phases execute in order: 1 -> 2 -> 3

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Core Todo | 0/2 | Planned | - |
| 2. Filters & Polish | 0/1 | Planned | - |
| 3. Responsive & Final | 0/1 | Planned | - |
