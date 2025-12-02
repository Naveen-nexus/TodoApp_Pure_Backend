// import the model
const Todo = require("../models/todo");

// define route handler
exports.createTodo = async (req, res) => {
    try {
        // extract the title and description from req body
        const { title, description } = req.body;

        // create a new todo object using the model
        const response = await Todo.create({ title, description });

        // send a json response with a success flag
        return res.status(201).json({
            success: true,
            data: response,
            message: "entry created successfully",
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            data: "internal server error",
            message: error.message,
        });
    }
};

// controller for creating a todo
