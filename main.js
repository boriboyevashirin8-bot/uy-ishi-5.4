const form = document.getElementById('todoForm');
const input = document.getElementById('todoInput');
const list = document.getElementById('todoList');

let todos = JSON.parse(localStorage.getItem('todos')) || [];
input.value = localStorage.getItem('todo-draft') || '';

input.addEventListener('input', () => {
  localStorage.setItem('todo-draft', input.value);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  todos.push({
    text,
    time: new Date().toISOString()
  });

  input.value = '';
  localStorage.removeItem('todo-draft');
  save();
  show();
});

function save() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function show() {
  list.innerHTML = '';

  if (todos.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = "Vazifa yo‘q ";
    empty.className = 'text-center text-gray-400 italic';
    list.appendChild(empty);
    return;
  }

  todos.forEach((todo, i) => {
    const li = document.createElement('li');
    li.className = 'bg-pink-100 p-3 rounded flex justify-between items-center';

    const left = document.createElement('div');

    const t = document.createElement('div');
    t.textContent = todo.text;
    t.className = 'text-gray-800';

    const d = new Date(todo.time);
    const tm = document.createElement('div');
    tm.textContent = d.getHours().toString().padStart(2, '0') + ':' + d.getMinutes().toString().padStart(2, '0');
    tm.className = 'text-xs text-gray-500';

    left.appendChild(t);
    left.appendChild(tm);

    const del = document.createElement('button');
    del.innerHTML = '<i class="fas fa-trash"></i>';
    del.className = 'text-pink-500 hover:text-pink-700 text-sm';
    del.onclick = () => {
      todos.splice(i, 1);
      save();
      show();
    };

    li.appendChild(left);
    li.appendChild(del);
    list.appendChild(li);
  });
}

show();


