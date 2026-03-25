const taskInput  = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList   = document.getElementById('task-list');

function createTaskElement(taskText) {
  const li = document.createElement('li');
  li.classList.add('task-item');
  li.textContent = taskText;

  const deleteBtn = document.createElement('button');
  deleteBtn.classList.add('delete-btn');
  deleteBtn.textContent = 'Eliminar';

  deleteBtn.addEventListener('click', () => {
    li.remove();
    saveTasks();
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  saveTasks();
}

addTaskBtn.addEventListener('click', () => {
  const text = taskInput.value.trim();

  if (text !== '') {
    createTaskElement(text);
    taskInput.value = '';   
    taskInput.focus();      
  }
});

taskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addTaskBtn.click();
});

function saveTasks() {
  const items = document.querySelectorAll('.task-item');
  const tasks = [];

  items.forEach((item) => {
    tasks.push(item.childNodes[0].textContent);
  });

  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const stored = localStorage.getItem('tasks');

  if (stored) {
    const tasks = JSON.parse(stored);
    tasks.forEach((taskText) => createTaskElement(taskText));
  }
}

loadTasks();