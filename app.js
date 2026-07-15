const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

async function loadTasks() {
  const response = await fetch('/api/tasks');
  const tasks = await response.json();
  renderTasks(tasks);
}

function renderTasks(tasks) {
  taskList.innerHTML = '';

  if (!tasks.length) {
    taskList.innerHTML = '<li>No tasks yet.</li>';
    return;
  }

  tasks.forEach((task) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="${task.done ? 'done' : ''}">${task.title}</span>
      <span class="actions">
        <button data-action="toggle" data-id="${task.id}">${task.done ? 'Undo' : 'Done'}</button>
        <button data-action="delete" data-id="${task.id}">Delete</button>
      </span>
    `;
    taskList.appendChild(li);
  });
}

taskForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) return;

  await fetch('/api/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });

  taskInput.value = '';
  loadTasks();
});

taskList.addEventListener('click', async (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  const { action, id } = button.dataset;

  if (action === 'delete') {
    await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
  }

  if (action === 'toggle') {
    await fetch(`/api/tasks/${id}/toggle`, { method: 'PATCH' });
  }

  loadTasks();
});

loadTasks();
