class TodoApp {
    constructor() {
        this.taskInput = document.getElementById('taskInput');
        this.addTaskBtn = document.getElementById('addTaskBtn');
        this.taskList = document.getElementById('taskList');
        this.emptyState = document.getElementById('emptyState');
        this.totalTasksSpan = document.getElementById('totalTasks');
        this.completedTasksSpan = document.getElementById('completedTasks');
        this.pendingTasksSpan = document.getElementById('pendingTasks');

        this.tasks = [];
        this.init();
    }

    init() {
        this.loadTasks();
        this.setupEventListeners();
        this.renderTasks();
        this.updateStats();
    }

    setupEventListeners() {
        this.addTaskBtn.addEventListener('click', () => this.addTask());

        this.taskInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') this.addTask();
        });

        this.taskList.addEventListener('click', (e) => {
            if (e.target.classList.contains('task-checkbox')) this.toggleTask(e.target.dataset.index);
            else if (e.target.classList.contains('delete-btn')) this.deleteTask(e.target.dataset.index);
        });
    }

    loadTasks() {
        const storedTasks = localStorage.getItem('todoTasks');
        if (storedTasks) this.tasks = JSON.parse(storedTasks);
    }

    saveTasks() {
        localStorage.setItem('todoTasks', JSON.stringify(this.tasks));
    }

    addTask() {
        const taskText = this.taskInput.value.trim();
        if (!taskText) return alert('Please enter a task!');

        const newTask = {
            id: Date.now(),
            text: taskText,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.tasks.push(newTask);
        this.taskInput.value = '';
        this.saveTasks();
        this.renderTasks();
        this.updateStats();
        this.taskInput.focus();
    }

    toggleTask(index) {
        this.tasks[parseInt(index)].completed = !this.tasks[parseInt(index)].completed;
        this.saveTasks();
        this.renderTasks();
        this.updateStats();
    }

    deleteTask(index) {
        this.tasks.splice(parseInt(index), 1);
        this.saveTasks();
        this.renderTasks();
        this.updateStats();
    }

    renderTasks() {
        this.taskList.innerHTML = '';

        if (this.tasks.length === 0) {
            this.emptyState.style.display = 'block';
            return;
        }

        this.emptyState.style.display = 'none';

        this.tasks.forEach((task, index) => {
            const taskItem = document.createElement('li');
            taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
            taskItem.innerHTML = `
                <input type="checkbox" class="task-checkbox" data-index="${index}" ${task.completed ? 'checked' : ''}>
                <span class="task-text">${this.escapeHtml(task.text)}</span>
                <button class="delete-btn" data-index="${index}">Delete 🗑️</button>
            `;
            this.taskList.appendChild(taskItem);
        });
    }

    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(task => task.completed).length;
        const pending = total - completed;

        this.totalTasksSpan.textContent = total;
        this.completedTasksSpan.textContent = completed;
        this.pendingTasksSpan.textContent = pending;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

document.addEventListener('DOMContentLoaded', () => new TodoApp());
