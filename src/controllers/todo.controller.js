const Todo = require("../models/Todo")

const createTodo = async (req,res) =>{
    const {todo} = req.body
    const id = req.user
    const createdTodo = await Todo.create({user:id,todo})
    res.json({message:"Todo created Successfully",todo:createdTodo}).status(200)
}

const getTodos = async (req,res)=>{
    const id = req.user
    const todos = await Todo.find({user:id});
    res.json({message:"Todos fetched successfully",todos}).status(200)
}

module.exports = {createTodo,getTodos}