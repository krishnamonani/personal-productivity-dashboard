// This file handles saving and loading tasks from LocalStorage

// Load tasks from LocalStorage
export function loadTasks() {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
}

// Save tasks to LocalStorage
export function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
