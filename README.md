# Task Tracker

A clean and responsive Task Tracker application built with Next.js. This project supports task creation, task details using dynamic routing, editing, deleting, status updates, and browser localStorage persistence.

## Features

- Dashboard page
- All tasks page
- Dynamic task details page
- About page
- Add new tasks
- View individual task details
- Edit existing tasks
- Delete tasks with confirmation
- Mark tasks as completed or pending
- Store tasks in localStorage
- Data remains after page refresh
- Responsive UI
- Reusable components

## Routes

| Route | Description |
|---|---|
| `/` | Home / Dashboard page |
| `/tasks` | View and manage all tasks |
| `/tasks/[id]` | View details of a single task |
| `/about` | About the project |

## Tech Stack

- Next.js
- React
- JavaScript
- CSS
- localStorage

## Project Structure

```text
task-tracker/
├── app/
│   ├── layout.js
│   ├── page.js
│   ├── globals.css
│   ├── about/
│   │   └── page.js
│   └── tasks/
│       ├── page.js
│       └── [id]/
│           └── page.js
├── components/
│   ├── Navbar.jsx
│   └── TaskCard.jsx
└── lib/
    └── storage.js
```

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the app in your browser:

```text
http://localhost:3000
```

## How It Works

Tasks are stored in the browser using localStorage. When a user adds, edits, deletes, or updates a task status, the task list is saved automatically. This keeps the data available even after refreshing the page.

## Main Functionalities

### Create Task

Users can add a task with:

- Title
- Description
- Priority
- Due date
- Status

### View Tasks

Users can view all tasks on the `/tasks` page.

### View Task Details

Each task has a separate dynamic page, such as:

```text
/tasks/1
/tasks/2
```

### Edit Task

Users can update task information from the task details page.

### Delete Task

Users can delete a task after confirming the action.

### Update Status

Users can mark tasks as completed or pending.

## Assignment Requirements Covered

- Multiple Next.js routes
- Dynamic routing
- CRUD operations
- localStorage persistence
- Responsive design
- Reusable components
- Clean project structure
- Task detail page
- README file

## Author

Mayank Sahu