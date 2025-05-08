// controllers/todoController.js
const Todo = require('../models/Todo');

// Get all todos
exports.getAllTodos = (req, res) => {
  // Check for query parameters
  const { status } = req.query;
  let todos;

  if (status === 'completed') {
    todos = Todo.getTodosByStatus(true);
  } else if (status === 'active') {
    todos = Todo.getTodosByStatus(false);
  } else {
    todos = Todo.getAllTodos();
  }

  res.render('todos/index', {
    title: 'Todos',
    todos,
    activeFilter: status || 'all'
  });
};

// Show single todo
exports.getTodoById = (req, res) => {
  const todo = Todo.getTodoById(req.params.id);
  
  if (!todo) {
    return res.status(404).render('error', {
      title: 'Todo Not Found',
      message: 'The requested todo could not be found.',
      error: { status: 404 }
    });
  }
  
  res.render('todos/show', {
    title: todo.title,
    todo
  });
};

// Show create form
exports.showCreateForm = (req, res) => {
  res.render('todos/create', {
    title: 'Create Todo'
  });
};

// Create todo
exports.createTodo = (req, res) => {
  const newTodo = Todo.createTodo(req.body);
  req.app.locals.success_msg = 'Todo created successfully!';
  res.redirect('/todos');
};

// Show edit form
exports.showEditForm = (req, res) => {
  const todo = Todo.getTodoById(req.params.id);
  
  if (!todo) {
    return res.status(404).render('error', {
      title: 'Todo Not Found',
      message: 'The requested todo could not be found.',
      error: { status: 404 }
    });
  }
  
  res.render('todos/edit', {
    title: `Edit: ${todo.title}`,
    todo
  });
};

// Update todo
exports.updateTodo = (req, res) => {
  const updatedTodo = Todo.updateTodo(req.params.id, req.body);
  
  if (!updatedTodo) {
    return res.status(404).render('error', {
      title: 'Todo Not Found',
      message: 'The requested todo could not be found.',
      error: { status: 404 }
    });
  }
  
  req.app.locals.success_msg = 'Todo updated successfully!';
  res.redirect(`/todos/${updatedTodo.id}`);
};

// Toggle todo status
exports.toggleTodoStatus = (req, res) => {
  const todo = Todo.toggleTodoStatus(req.params.id);
  
  if (!todo) {
    return res.status(404).render('error', {
      title: 'Todo Not Found',
      message: 'The requested todo could not be found.',
      error: { status: 404 }
    });
  }
  
  res.redirect('/todos');
};

// Delete todo
exports.deleteTodo = (req, res) => {
  const deleted = Todo.deleteTodo(req.params.id);
  
  if (!deleted) {
    return res.status(404).render('error', {
      title: 'Todo Not Found',
      message: 'The requested todo could not be found.',
      error: { status: 404 }
    });
  }
  
  req.app.locals.success_msg = 'Todo deleted successfully!';
  res.redirect('/todos');
};