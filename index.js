const express = require("express");
const app = express();

//load config from env file
require("dotenv").config();
const PORT = process.env.PORT || 4000;

//middlewares to parsejson request body
app.use(express.json());

//import routes for todo app
const todoRoutes = require("./routes/todo");

//mount the todo routes
app.use("/api/v1/todos", todoRoutes);   

//start the server
app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`);
});

//connect to the database
const dbconnect = require("./config/database");
dbconnect();//jo uper kiya hai vo express server banaya hai jisme todo app ke routes ko mount kiya hai aur database se connect kiya hai

//muje default route bhi likhna padega

app.get("/", (req, res) => {
    res.send(`<h1>Welcome to Todo API</h1>`);       
});