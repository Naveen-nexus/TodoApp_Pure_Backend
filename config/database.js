const mongoose = require("mongoose");

require("dotenv").config();

const dbConnect = () =>{
    const uri = process.env.DATABASE_URL;
    if (!uri) {
        console.log("DATABASE_URL not set in environment; skipping DB connect.");
        return;
    }

    mongoose.connect(uri)
    .then(() => console.log("db ka connection is succesfull"))
    .catch((error) => {
        console.log("issue in db connection");
        console.log(error.message);
        // If DB connection fails, exit to avoid running in a broken state
        process.exit(1);
    });
}

module.exports = dbConnect; // exporting the function