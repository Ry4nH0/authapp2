// api/index.js
const express = require('express');
const router = express.Router();

// Replace todos with relevant api
const todos = require('./todos');

// Replace todos with relevant api
router.use('/', todos); // exposes /todos

module.exports = router;
