const express = require('express');
const router = express.Router();

//import the createTodo controller
const { createTodo } = require('../controllers/createtodo');
const { gettodo, gettodobyId } = require('../controllers/gettodo');
const { updateTodo } = require('../controllers/updatetodo');
const { deleteTodo } = require('../controllers/deletetodo');

//define API route
router.post("/createTodo", createTodo);
router.get("/gettodo", gettodo);
router.get("/gettodo/:id", gettodobyId);
router.put("/updateTodo/:id", updateTodo);
router.delete("/deleteTodo/:id", deleteTodo);

//export the router
module.exports = router;