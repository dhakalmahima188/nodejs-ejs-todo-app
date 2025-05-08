// routes/index.js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', {
    title: 'Todo App',
    message: 'Welcome to the Todo App!'
  });
});

module.exports = router;