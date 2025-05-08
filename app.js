// app.js
const express = require('express');
const path = require('path');
const methodOverride = require('method-override');

// Initialize express app
const app = express();

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(methodOverride('_method')); // For PUT/DELETE in forms
app.use(express.static(path.join(__dirname, 'public')));

// Global variables - for flash messages
app.use((req, res, next) => {
  res.locals.success_msg = req.app.locals.success_msg;
  req.app.locals.success_msg = null;
  next();
});

// Routes
const indexRouter = require('./routes/index');
const todosRouter = require('./routes/todos');

app.use('/', indexRouter);
app.use('/todos', todosRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).render('error', {
    title: 'Page Not Found',
    message: 'The page you are looking for does not exist.',
    error: { status: 404 }
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});