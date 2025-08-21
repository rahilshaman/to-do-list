// Get references to elements
const addTaskButton = document.getElementById('addTaskButton');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const errorMessage = document.getElementById('errorMessage');

// Add task on button click
addTaskButton.addEventListener('click', addTask);

// Optional: Add task on Enter key press
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();

  // Show error if input is empty
  if (taskText === "") {
    showError("⚠️ Please enter a task.");
    return;
  }

  // Create task item
  const taskItem = document.createElement('li');
  taskItem.classList.add('task-item');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.addEventListener('change', () => {
    taskItem.classList.toggle('completed');
  });

  const taskName = document.createElement('span');
  taskName.textContent = taskText;

  const deleteButton = document.createElement('button');
  deleteButton.classList.add('delete-btn');
  deleteButton.textContent = "🗑️";
  deleteButton.addEventListener('click', () => {
    taskItem.remove();
  });

  taskItem.appendChild(checkbox);
  taskItem.appendChild(taskName);
  taskItem.appendChild(deleteButton);
  taskList.appendChild(taskItem);

  // Clear input and error
  taskInput.value = '';
  clearError();
}

function showError(message) {
  errorMessage.textContent = message;
  setTimeout(clearError, 3000);
}

function clearError() {
  errorMessage.textContent = '';
}
