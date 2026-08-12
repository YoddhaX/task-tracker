export const STORAGE_KEY = "task-tracker-tasks";

export const defaultTasks = [
  {
    id: "1",
    title: "Learn Next.js Routing",
    description: "Create routes and dynamic task pages.",
    status: "pending",
    priority: "High",
    dueDate: "2026-08-20",
    createdAt: new Date().toISOString()
  }
];

export function getTasks() {
  if (typeof window === "undefined") return [];

  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultTasks));
    return defaultTasks;
  }

  return JSON.parse(saved);
}

export function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}