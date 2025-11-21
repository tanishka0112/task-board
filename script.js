const newTaskInput = document.getElementById('new-task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const todoList = document.getElementById('todo-list');
const inProgressList = document.getElementById('inprogress-list');
const doneList = document.getElementById('done-list');
const counts = {
  todo: document.getElementById('todo-count'),
  inprogress: document.getElementById('inprogress-count'),
  done: document.getElementById('done-count')
};
const themeBtn = document.getElementById('theme-btn');


themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeBtn.innerText = document.body.classList.contains('dark') ? '🌞 Switch Theme' : '🌗 Switch Theme';
});

function updateCounts() {
  counts.todo.textContent = todoList.children.length;
  counts.inprogress.textContent = inProgressList.children.length;
  counts.done.textContent = doneList.children.length;
}

function createTaskElement(text) {
  const task = document.createElement('div');
  task.classList.add('task');
  task.setAttribute('draggable', 'true');

  const taskText = document.createElement('div');
  taskText.classList.add('task-text');
  taskText.textContent = text;

  const actions = document.createElement('div');
  actions.classList.add('task-actions');

  const editBtn = document.createElement('button');
  editBtn.innerHTML = '✏️';
  editBtn.title = "Edit task";

  const deleteBtn = document.createElement('button');
  deleteBtn.innerHTML = '🗑️';
  deleteBtn.title = "Delete task";

  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);
  task.appendChild(taskText);
  task.appendChild(actions);

  
  editBtn.addEventListener('click', () => {
    if (task.classList.contains('task-editing')) return;
    task.classList.add('task-editing');
    const input = document.createElement('input');
    input.type = 'text';
    input.value = taskText.textContent;
    task.replaceChild(input, taskText);
    input.focus();

    function saveEdit() {
      if (input.value.trim() === '') {
        alert('Task cannot be empty!');
        input.focus();
        return;
      }
      taskText.textContent = input.value.trim();
      task.replaceChild(taskText, input);
      task.classList.remove('task-editing');
    }
    input.onblur = saveEdit;
    input.onkeydown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveEdit();
      }
      if (e.key === 'Escape') {
        task.replaceChild(taskText, input);
        task.classList.remove('task-editing');
      }
    };
  });

  
  deleteBtn.addEventListener('click', () => {
    if (confirm('Are you sure you want to delete this task?')) {
      task.remove();
      updateCounts();
    }
  });

  
  task.addEventListener('dragstart', (e) => {
    task.classList.add('dragging');
    e.dataTransfer.setData('text/plain', null);
    draggedTask = task;
  });
  task.addEventListener('dragend', () => {
    task.classList.remove('dragging');
    draggedTask = null;
    updateCounts();
  });

  return task;
}

addTaskBtn.addEventListener('click', () => {
  const value = newTaskInput.value.trim();
  if (value === '') {
    alert('Please enter a task description');
    return;
  }
  const task = createTaskElement(value);
  todoList.appendChild(task);
  newTaskInput.value = '';
  newTaskInput.focus();
  updateCounts();
});
newTaskInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    addTaskBtn.click();
  }
});


let draggedTask = null;
const columns = document.querySelectorAll('.task-list');
columns.forEach(column => {
  column.addEventListener('dragover', e => {
    e.preventDefault();
    const afterElement = getDragAfterElement(column, e.clientY);
    if (afterElement === null) {
      column.appendChild(draggedTask);
    } else {
      column.insertBefore(draggedTask, afterElement);
    }
  });
});
function getDragAfterElement(container, y) {
  const draggableElements = [...container.querySelectorAll('.task:not(.dragging)')];
  return draggableElements.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) {
      return { offset: offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY }).element;
}


['complete pending assiments', 'skincare ', 'revision imp notes'].forEach(text => {
  todoList.appendChild(createTaskElement(text));
});
updateCounts();
