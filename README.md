# Front-End Assignment

## Project Overview
This project contains two main components as per the assignment:

1. **Tree View Component**
2. **Kanban Board Component**

Both are built using **React + TypeScript**, with clean structure and minimal styling.

---

## 1. Tree View Component

### Features
- Recursive tree rendering
- Expand / collapse nodes
- Lazy loading simulation using `setTimeout`
- Add and delete node placeholders (delete shows confirmation)
- Clean and reusable component structure

### How it works
- Each node is represented by a `TreeNode` component
- Expand/collapse handled by local state
- Lazy loading simulates API call on expanding a node
- Add child node and delete node buttons trigger alert or confirmation (for demonstration)

### Future Improvements
- Fully implement add/delete logic with state lifting
- Drag and drop support to reorder nodes
- Integrate with real API for dynamic tree data

---

## 2. Kanban Board Component

### Features
- Three columns: Todo, In Progress, Done
- Add new cards
- Delete cards
- Inline editing of card title (double click)
- Responsive layout: columns stack vertically on small screens

### How it works
- `KanbanBoard` maintains overall state of columns
- `Column` component renders list of cards and provides add/delete functions
- `Card` component supports inline editing and deletion
- State updates automatically trigger UI re-render

### Future Improvements
- Drag & drop cards between columns
- Persist state using localStorage or backend API
- Enhanced styling for better UX

---

## Tech Stack
- React
- TypeScript
- CSS (minimal)

---

## Running the Project

1. Install dependencies:
```bash
npm install
