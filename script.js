const taskInput = document.getElementById('task-input');
const prioritySelect = document.getElementById('priority-select');
const categoryInput = document.getElementById('category-input');
const dueDateInput = document.getElementById('due-date');
const addTaskBtn = document.getElementById('add-task');
const taskList = document.getElementById('task-list');
const filterBtns = document.querySelectorAll('.filters button');
const clearCompletedBtn = document.getElementById('clear-completed');
const toggleDarkModeBtn = document.getElementById('toggle-dark-mode');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let filter = 'active';

// Load dark mode preference
if (localStorage.getItem('darkMode') === 'enabled') {
  document.body.classList.add('dark-mode');
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = '';
  let filtered = tasks;
  if (filter === 'active') filtered = tasks.filter(t => !t.done);
  else if (filter === 'done') filtered = tasks.filter(t => t.done);

  filtered.forEach((task, index) => {
    const card = document.createElement('div');
    card.className = 'task-card';

    const info = document.createElement('div');
    info.className = 'task-info';
    info.innerHTML = `<strong>${task.text}</strong><br>
      Priority: ${task.priority}<br>
      Category: ${task.category || 'N/A'}<br>
      Due: ${task.due || 'N/A'}`;

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const upBtn = document.createElement('button');
    upBtn.className = 'btn-up';
    upBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    upBtn.onclick = () => moveTask(index, -1);

    const downBtn = document.createElement('button');
    downBtn.className = 'btn-down';
    downBtn.innerHTML = '<i class="fas fa-arrow-down"></i>';
    downBtn.onclick = () => moveTask(index, 1);

    const completeBtn = document.createElement('button');
    completeBtn.className = 'btn-complete';
    completeBtn.innerHTML = '<i class="fas fa-check-circle"></i>';
    completeBtn.onclick = () => toggleDone(index);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn-delete';
    deleteBtn.innerHTML = '<i class="fas fa-trash-alt"></i>';
    deleteBtn.onclick = () => deleteTask(index);

    actions.append(upBtn, downBtn, completeBtn, deleteBtn);
    card.append(info, actions);
    taskList.appendChild(card);
  });
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({
    text,
    priority: prioritySelect.value,
    category: categoryInput.value,
    due: dueDateInput.value,
    done: false
  });
  saveTasks();
  renderTasks();
  taskInput.value = '';
  categoryInput.value = '';
  dueDateInput.value = '';
}

function toggleDone(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function moveTask(index, dir) {
  const newIndex = index + dir;
  if (newIndex < 0 || newIndex >= tasks.length) return;
  const temp = tasks[index];
  tasks[index] = tasks[newIndex];
  tasks[newIndex] = temp;
  saveTasks();
  renderTasks();
}

addTaskBtn.addEventListener('click', addTask);

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filter = btn.dataset.filter;
    renderTasks();
  });
});

clearCompletedBtn.addEventListener('click', () => {
  tasks = tasks.filter(t => !t.done);
  saveTasks();
  renderTasks();
});

toggleDarkModeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const mode = document.body.classList.contains('dark-mode') ? 'enabled' : 'disabled';
  localStorage.setItem('darkMode', mode);
});

renderTasks();
