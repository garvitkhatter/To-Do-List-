// Task Manager with Local Storage
const STORAGE_KEY = 'todoTasks';

// Initialize app on page load
document.addEventListener('DOMContentLoaded', () => {
  loadTasks();
  setupEventListeners();
  updateStats();
});

// Setup event listeners
function setupEventListeners() {
  const input = document.getElementById('taskInput');
  const addBtn = document.getElementById('addBtn');
  const clearBtn = document.getElementById('clearBtn');

  // Add task on button click
  addBtn.addEventListener('click', addTask);

  // Add task on Enter key
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  });

  // Clear all tasks
  clearBtn.addEventListener('click', clearAllTasks);
}

// Add new task
function addTask() {
  const input = document.getElementById('taskInput');
  const taskText = input.value.trim();

  if (taskText === '') {
    input.focus();
    return;
  }

  // Create task object
  const task = {
    id: Date.now(),
    text: taskText,
    completed: false
  };

  // Get existing tasks
  const tasks = getTasks();
  tasks.push(task);

  // Save to localStorage
  saveTasks(tasks);

  // Refresh UI to remove empty state message
  refreshUI();

  // Clear input
  input.value = '';
  input.focus();

  // Update stats
  updateStats();
}

// Add task to UI
function addTaskToUI(task) {
  const taskList = document.getElementById('taskList');
  const li = document.createElement('li');

  if (task.completed) {
    li.classList.add('completed');
  }

  li.dataset.id = task.id;

  // Task content
  const taskContent = document.createElement('span');
  taskContent.className = 'task-content';
  taskContent.textContent = task.text;

  // Actions container
  const actionsDiv = document.createElement('div');
  actionsDiv.className = 'task-actions';

  // Complete button
  const completeBtn = document.createElement('button');
  completeBtn.className = 'complete-btn';
  completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
  completeBtn.onclick = (e) => {
    e.stopPropagation();
    toggleTaskCompletion(task.id);
  };

  // Remove button
  const removeBtn = document.createElement('button');
  removeBtn.className = 'remove-btn';
  removeBtn.textContent = 'Delete';
  removeBtn.onclick = (e) => {
    e.stopPropagation();
    deleteTask(task.id);
  };

  actionsDiv.appendChild(completeBtn);
  actionsDiv.appendChild(removeBtn);

  li.appendChild(taskContent);
  li.appendChild(actionsDiv);

  // Toggle completion on click
  li.addEventListener('click', () => {
    toggleTaskCompletion(task.id);
  });

  taskList.appendChild(li);
}

// Toggle task completion
function toggleTaskCompletion(id) {
  const tasks = getTasks();
  const task = tasks.find(t => t.id === id);

  if (task) {
    task.completed = !task.completed;
    saveTasks(tasks);
    refreshUI();
    updateStats();
  }
}

// Delete task
function deleteTask(id) {
  const tasks = getTasks().filter(t => t.id !== id);
  saveTasks(tasks);
  refreshUI();
  updateStats();
}

// Clear all tasks
function clearAllTasks() {
  if (getTasks().length === 0) {
    alert('No tasks to clear!');
    return;
  }

  if (confirm('Are you sure you want to delete all tasks? This action cannot be undone.')) {
    saveTasks([]);
    refreshUI();
    updateStats();
  }
}

// Refresh UI
function refreshUI() {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';

  const tasks = getTasks();

  if (tasks.length === 0) {
    taskList.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">✓</div>
        <div class="empty-state-text">No tasks yet. Add one to get started!</div>
      </div>
    `;
    return;
  }

  tasks.forEach(task => addTaskToUI(task));
}

// Update statistics
function updateStats() {
  const tasks = getTasks();
  const completed = tasks.filter(t => t.completed).length;
  const total = tasks.length;

  document.getElementById('totalTasks').textContent = total;
  document.getElementById('completedTasks').textContent = completed;
}

// Get tasks from localStorage
function getTasks() {
  const tasks = localStorage.getItem(STORAGE_KEY);
  return tasks ? JSON.parse(tasks) : [];
}

// Save tasks to localStorage
function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  refreshUI();
  updateStats();
}
