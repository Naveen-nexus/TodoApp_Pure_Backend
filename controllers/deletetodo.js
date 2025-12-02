// import the model
const todo = require("../models/todo");
const Todo = require("../models/todo");

// define route handler
exports.deleteTodo = async (req, res) => {
    try{
        const {id} = req.params;

        await todo.findByIdAndDelete(id);

        res.json({
            success: true,
            message: "todo deleted successfully"
        })

    }
    catch(err){
        console.error(err);
        res.status(500)
        .json({
            success: false,
            error: err.message,
            message: "server error"
        });

    }
}


// controller for creating a todo
