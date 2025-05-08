// routes/todos.js
const express = require('express');
const router = express.Router();
const todoController = require('../controllers/todoController');

// Get all todos
router.get('/', todoController.getAllTodos);

// Show create form
router.get('/create', todoController.showCreateForm);

// Create todo
router.post('/', todoController.createTodo);

// Show single todo
router.get('/:id', todoController.getTodoById);

// Show edit form
router.get('/:id/edit', todoController.showEditForm);

// Update todo
router.put('/:id', todoController.updateTodo);

// Toggle todo status
router.patch('/:id/toggle', todoController.toggleTodoStatus);

// Delete todo
router.delete('/:id', todoController.deleteTodo);

module.exports = router;