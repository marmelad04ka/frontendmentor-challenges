// utils/loadTasks.js
export function loadTasks() {
  try {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}
