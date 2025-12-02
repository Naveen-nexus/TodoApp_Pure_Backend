const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
    {
        title:{
            type: String,
            required: true,
            maxLength: 50,
        },
        description:{
            type: String,
            required: true,
            maxLength: 50,
        },
        createdAt:{
            type: Date,
            required: true,
            default: Date.now,
        },
        updatedAt:{
            type: Date,
            required: true,
            default: Date.now,
        },
    }
)

module.exports = mongoose.model("Todo", todoSchema); // exporting the model named Todo with todoSchema schema


//jo model uper banaya hai usko kaun use karne wale hai controllers me isliye export kiya hai
//schema => description of your data is schema aapke ke data ke bare me jo information mil rahi hai vo haio schema