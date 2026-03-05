# Course Search (Vue 3 + Vite) — Mock “Matrix CMS component” Demo

A small **Vue 3** demo app that simulates a typical **University / CMS website component**: a “Course Search” widget that can be embedded into a public-facing page.

This project is designed for interview/demo purposes — to show clean Vue 3 patterns, component design, and common UI state handling.

---

## What this demo shows

- Vue 3 **Single File Components (SFC)**
- Composition API (`ref`, `computed`, `watch`, `onMounted`)
- Component communication (**props / emits**)
- Filtering/search UI patterns (keyword + faculty filter)
- Loading / error states (mock async API)
- “CMS component” mindset: self-contained widget that can live inside a larger website

---

## Features

- Search courses by **code** or **title**
- Filter courses by **faculty**
- Course list rendering (cards)
- Course detail view (modal / panel)
- Clear filters
- Mock API + loading state (easy to swap to real API later)

> Note: data is currently mocked for simplicity. The API layer is structured so it can be replaced with a real backend endpoint.

---

## Tech Stack

- **Vue 3**
- **Vite**
- JavaScript (ES modules)

---

## Getting Started

### Prerequisites
- Node.js 18+ recommended
- npm

### Install & Run
```bash
npm install
npm run dev