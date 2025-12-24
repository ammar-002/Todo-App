import { Todo } from "../models/todo.js";
export const createTodo = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Something Is Missing",
      });
    }
    const todo = await Todo.create({
      title,
      description,
    });
    return res.status(201).json({
      success: true,
      message: "Todo Created Successfully",
      todo,
    });
  } catch (error) {
    console.log(error);
  }
};

export const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find();
    return res.status(200).json({
      success: true,
      todos,
    });
  } catch (error) {
    console.log(error);
  }
};

export const updateTodo = async (req, res) => {
  try {
    const todoId = req.params.todoid;
    const { title, description } = req.body;
    const updatedtodo = await Todo.findByIdAndUpdate(
      todoId,
      { title, description },
      { new: true }
    );
    return res.status(200).json({
      success: true,
      title: updatedtodo.title,
      description: updatedtodo.description,
      message: "Todo Updated",
    });
  } catch (error) {
    console.log(error);
  }
};

export const deleteTodo = async (req, res) => {
  try {
    const todoId = req.params.todoid;
    const todo = await Todo.findByIdAndDelete(todoId);
    res.status(200).json({
      success: true,
      message: "Deleted Successfully",
    });
  } catch (error) {
    console.log(error);
  }
};

export const getTodoById = async (req, res) => {
  try {
    const todoId = req.params.id;
    const todo = await Todo.findById(todoId);
    if (!todo) {
      return res.status(400).json({
        message: "Can't Find Todo",
        success: false,
      });
    }
    return res.status(200).json({
      success: true,
      message:"Todo Found",
      todo
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Something Went Wrong",
      success: false,
    });
  }
};
