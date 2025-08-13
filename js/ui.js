import { Task } from './tasks.js';
import { saveTasks } from './storage.js';

// RENDER TASKS TO THE UI
export function renderTasks(tasks) {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = ""; // Clear existing

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.textContent = task.title;
        
        // Mark completed tasks visually
        if (task.completed) li.classList.add("completed");

        // Toggle button
        const toggleBtn = document.createElement("button");
        toggleBtn.textContent = task.completed ? "Undo" : "Complete";
        toggleBtn.addEventListener("click", () => {
            task.toggle();
            saveTasks(tasks);
            renderTasks(tasks);
            renderStats(tasks);
        });

        // Delete button
        const delBtn = document.createElement("button");
        delBtn.textContent = "❌";
        delBtn.addEventListener("click", () => {
            const index = tasks.findIndex(t => t.id === task.id);
            tasks.splice(index, 1);
            saveTasks(tasks);
            renderTasks(tasks);
            renderStats(tasks);
        });

        li.appendChild(toggleBtn);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

// BIND EVENTS (Adding new tasks)
export function bindTaskEvents(tasks) {
    document.getElementById("addTaskBtn").addEventListener("click", () => {
        const input = document.getElementById("taskInput");
        const title = input.value.trim();

        if (!title) {
            alert("Task cannot be empty!");
            return;
        }

        const newTask = new Task(title);
        tasks.push(newTask);
        saveTasks(tasks);
        renderTasks(tasks);
        renderStats(tasks);

        input.value = ""; // Clear input
    });
}

// RENDER STATISTICS
export function renderStats(tasks) {
    const statsDiv = document.getElementById("statsContent");
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;

    statsDiv.innerHTML = `
        <p>Total Tasks: ${total}</p>
        <p>Completed: ${completed}</p>
        <p>Pending: ${pending}</p>
    `;
}
