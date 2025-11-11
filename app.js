let tasks = [];

// ✅ Update task list display
function updateTasksList() {
  const taskList = document.getElementById('task-list');
  taskList.innerHTML = '';

  tasks.forEach((task, index) => {
    const listItem = document.createElement('li');
    listItem.classList.add('taskItem');
    if (task.completed) listItem.classList.add('completed');

    listItem.innerHTML = `
      <div class="task">
        <input type="checkbox" class="checkbox" ${task.completed ? 'checked' : ''}>
        <p>${task.text}</p>
      </div>
      <div class="actions">
        <button class="delete-btn">🗑️</button>
      </div>
    `;

    // ✅ Checkbox event
    listItem.querySelector('.checkbox').addEventListener('change', (e) => {
      tasks[index].completed = e.target.checked;
      updateStats();
      updateTasksList();
    });

    // ✅ Delete button event
    listItem.querySelector('.delete-btn').addEventListener('click', () => {
      tasks.splice(index, 1);
      updateStats();
      updateTasksList();
    });

    taskList.appendChild(listItem);
  });

  updateStats();
}

// ✅ Add new task
function addTask() {
  const taskInput = document.getElementById('taskInput');
  const text = taskInput.value.trim();

  if (text) {
    tasks.push({ text, completed: false });
    taskInput.value = '';
    updateTasksList();
  }
}

// ✅ Update stats (completed / total)
function updateStats() {
  const number = document.getElementById('number');
  const completed = tasks.filter(t => t.completed).length;
  number.textContent = `${completed} / ${tasks.length}`;
}

// ✅ Event listener for form
document.getElementById('taskForm').addEventListener('submit', (e) => {
  e.preventDefault();
  addTask();
});
