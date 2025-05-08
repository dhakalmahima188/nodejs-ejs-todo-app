// models/Todo.js
class Todo {
    constructor() {
      this.todos = [
        {
          id: 1,
          title: 'Complete Node.js project',
          description: 'Finish the todo app using Express and EJS',
          completed: false,
          createdAt: new Date('2025-05-05')
        },
        {
          id: 2,
          title: 'Go grocery shopping',
          description: 'Buy fruits, vegetables, and milk',
          completed: true,
          createdAt: new Date('2025-05-06')
        },
        {
          id: 3,
          title: 'Exercise',
          description: '30 minutes of cardio and strength training',
          completed: false,
          createdAt: new Date('2025-05-07')
        }
      ];
      this.nextId = 4;
    }
  
    // Get all todos
    getAllTodos() {
      return this.todos;
    }
  
    // Get todos by status
    getTodosByStatus(completed) {
      return this.todos.filter(todo => todo.completed === completed);
    }
  
    // Get todo by id
    getTodoById(id) {
      return this.todos.find(todo => todo.id === parseInt(id));
    }
  
    // Create a new todo
    createTodo(todoData) {
      const newTodo = {
        id: this.nextId++,
        title: todoData.title,
        description: todoData.description || '',
        completed: false,
        createdAt: new Date()
      };
      this.todos.push(newTodo);
      return newTodo;
    }
  
    // Update a todo
    updateTodo(id, todoData) {
      const todoIndex = this.todos.findIndex(todo => todo.id === parseInt(id));
      
      if (todoIndex === -1) return null;
      
      const updatedTodo = {
        ...this.todos[todoIndex],
        title: todoData.title || this.todos[todoIndex].title,
        description: todoData.description || this.todos[todoIndex].description,
        completed: todoData.completed === 'on' ? true : false
      };
      
      this.todos[todoIndex] = updatedTodo;
      return updatedTodo;
    }
  
    // Toggle todo completion status
    toggleTodoStatus(id) {
      const todo = this.getTodoById(id);
      if (!todo) return null;
      
      todo.completed = !todo.completed;
      return todo;
    }
  
    // Delete a todo
    deleteTodo(id) {
      const todoIndex = this.todos.findIndex(todo => todo.id === parseInt(id));
      
      if (todoIndex === -1) return false;
      
      this.todos.splice(todoIndex, 1);
      return true;
    }
  }
  
  module.exports = new Todo();