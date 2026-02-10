(function () {
  'use strict';

  var STORAGE_KEY = 'todo-app-items';

  var todoInput = document.getElementById('todo-input');
  var todoList = document.getElementById('todo-list');
  var todoFooter = document.getElementById('todo-footer');
  var todoCount = document.getElementById('todo-count');
  var emptyState = document.getElementById('empty-state');
  var clearCompletedBtn = document.getElementById('clear-completed');
  var filterBtns = document.querySelectorAll('.filter-btn');

  var todos = loadTodos();
  var currentFilter = 'all';

  function loadTodos() {
    try {
      var stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  }

  function saveTodos() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }

  function createId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }

  function addTodo(text) {
    var trimmed = text.trim();
    if (!trimmed) return;

    var todo = {
      id: createId(),
      text: trimmed,
      completed: false,
    };

    todos = todos.concat([todo]);
    saveTodos();
    render();
  }

  function toggleTodo(id) {
    todos = todos.map(function (todo) {
      if (todo.id === id) {
        return { id: todo.id, text: todo.text, completed: !todo.completed };
      }
      return todo;
    });
    saveTodos();
    render();
  }

  function deleteTodo(id) {
    todos = todos.filter(function (todo) {
      return todo.id !== id;
    });
    saveTodos();
    render();
  }

  function clearCompleted() {
    todos = todos.filter(function (todo) {
      return !todo.completed;
    });
    saveTodos();
    render();
  }

  function getFilteredTodos() {
    if (currentFilter === 'active') {
      return todos.filter(function (t) { return !t.completed; });
    }
    if (currentFilter === 'completed') {
      return todos.filter(function (t) { return t.completed; });
    }
    return todos;
  }

  function createTodoElement(todo) {
    var li = document.createElement('li');
    li.className = 'todo-item' + (todo.completed ? ' completed' : '');
    li.dataset.id = todo.id;

    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'todo-checkbox';
    checkbox.checked = todo.completed;
    checkbox.setAttribute('aria-label', 'Mark "' + todo.text + '" as ' + (todo.completed ? 'incomplete' : 'complete'));

    var span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = todo.text;

    var deleteBtn = document.createElement('button');
    deleteBtn.className = 'todo-delete';
    deleteBtn.textContent = '\u00D7';
    deleteBtn.setAttribute('aria-label', 'Delete "' + todo.text + '"');

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    return li;
  }

  function removeAllChildren(element) {
    while (element.firstChild) {
      element.removeChild(element.firstChild);
    }
  }

  function render() {
    var filtered = getFilteredTodos();
    var activeCount = todos.filter(function (t) { return !t.completed; }).length;
    var completedCount = todos.filter(function (t) { return t.completed; }).length;

    removeAllChildren(todoList);

    if (todos.length === 0) {
      emptyState.hidden = false;
      todoFooter.hidden = true;
    } else {
      emptyState.hidden = true;
      todoFooter.hidden = false;

      filtered.forEach(function (todo) {
        todoList.appendChild(createTodoElement(todo));
      });

      if (filtered.length === 0) {
        var noMatch = document.createElement('li');
        noMatch.className = 'empty-state';
        noMatch.style.listStyle = 'none';
        var p = document.createElement('p');
        p.textContent = 'No ' + currentFilter + ' tasks';
        noMatch.appendChild(p);
        todoList.appendChild(noMatch);
      }
    }

    var itemWord = activeCount === 1 ? 'item' : 'items';
    todoCount.textContent = activeCount + ' ' + itemWord + ' left';

    clearCompletedBtn.hidden = completedCount === 0;

    filterBtns.forEach(function (btn) {
      if (btn.dataset.filter === currentFilter) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  // Event: Add todo on Enter
  todoInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      addTodo(todoInput.value);
      todoInput.value = '';
    }
  });

  // Event: Toggle and delete via delegation
  todoList.addEventListener('click', function (e) {
    var item = e.target.closest('.todo-item');
    if (!item) return;

    var id = item.dataset.id;

    if (e.target.classList.contains('todo-checkbox')) {
      toggleTodo(id);
    } else if (e.target.classList.contains('todo-delete')) {
      deleteTodo(id);
    }
  });

  // Event: Filter buttons
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      currentFilter = btn.dataset.filter;
      render();
    });
  });

  // Event: Clear completed
  clearCompletedBtn.addEventListener('click', clearCompleted);

  // Initial render
  render();
})();
