// Entry point of the app
import { renderTasks, bindTaskEvents, renderStats } from './ui.js';
import { loadTasks } from './storage.js';
import { fetchQuote } from './api.js';
import { createCounter, multiply } from './utils.js';

// Load tasks from storage
let tasks = loadTasks();

// When DOM is ready
document.addEventListener("DOMContentLoaded", () => {
    renderTasks(tasks);
    bindTaskEvents(tasks);
    renderStats(tasks);
    fetchQuote();

    // Example usage of closure
    const counter = createCounter();
    console.log("Counter Example:", counter(), counter(), counter());

    // Example usage of currying
    console.log("Multiply Example:", multiply(2)(5));
});
