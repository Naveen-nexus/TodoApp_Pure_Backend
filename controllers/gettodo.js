// import the model
const Todo = require("../models/todo");

//define the route handler
exports.gettodo = async (req, res) => {
    try {
        const todos = await Todo.find({});

        //response
        res.status(200)
        .json({
            success: true,
            data: todos,
            message: "todos fetched successfully"
        });
    }
    catch (error){
        console.error(err);
        res.status(500)
        .json({
            success: false,
            error: error.message,
            message: "server error"
        });

    }
}

exports.gettodobyId = async (req, res) => {
    try {
        //extract todo item basis on id
        const id = req.params.id;
        const todo = await Todo.findById({_id: id});  
        

        //data forgiven not found
        if(!todo){
            return res.status(404)
            .json({
                success: false,
                data: "todo not found",
                message: "todo not found"
            });
        }

        //data for given id found
        res.status(200)
        .json({
            success: true,
            data: todo,
            message: "todo fetched successfully"
        });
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