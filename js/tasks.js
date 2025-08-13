// This file handles the "Task" class and logic for creating/managing tasks

export class Task {
    constructor(title) {
        // Unique ID for each task using timestamp
        this.id = Date.now();
        this.title = title;
        this.completed = false;
    }

    // Toggle task status (complete/incomplete)
    toggle() {
        this.completed = !this.completed;
    }
}
    