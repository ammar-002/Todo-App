import express from 'express'
import { createTodo, deleteTodo, getAllTodos, getTodoById, updateTodo } from '../controllers/todo.js';
import isAuthenticated from '../middlewares/isAuthenticated.js';
const todorouter = express.Router()

todorouter.route("/create").post(isAuthenticated,createTodo)
todorouter.route("/getalltodos").get(isAuthenticated,getAllTodos)
todorouter.route("/update/:todoid").put(isAuthenticated,updateTodo)
todorouter.route("/delete/:todoid").delete(isAuthenticated,deleteTodo)
todorouter.route("/get/:id").get(isAuthenticated,getTodoById)
export default todorouter;

