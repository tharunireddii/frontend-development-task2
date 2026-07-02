// --- DOM Elements ---
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const emptyState = document.getElementById('emptyState');

// --- Application State ---
// Load existing tasks from local storage, or start with an empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// --- Core Functions ---

// Save tasks to browser's Local Storage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Render the UI based on current state
function renderTasks() {
    // Clear current list
    taskList.innerHTML = '';
    
    // Toggle empty state visibility
    if (tasks.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }

    // Loop through tasks and build DOM elements dynamically
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        if (task.completed) {
            li.classList.add('completed');
        }

        // Task Text element
        const span = document.createElement('span');
        span.classList.add('task-text');
        span.textContent = task.text;
        // Clicking text toggles completion
        span.addEventListener('click', () => toggleTask(index));

        // Delete Button element
        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('delete-btn');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => deleteTask(index));

        // Assemble the list item
        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// Add a new task
function addTask() {
    const text = taskInput.value.trim();
    if (text !== '') {
        tasks.push({ text: text, completed: false });
        taskInput.value = ''; // Clear input field
        saveTasks();
        renderTasks();
    }
}

// Toggle task status (completed / active)
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

// Delete a task from the array
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

// --- Event Listeners ---

// Listen for button click
addBtn.addEventListener('click', addTask);

// Listen for "Enter" key inside the input field
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Initialize the app on page load
renderTasks();
