import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express();

const PORT = process.env.PORT;

// Importing User APIs

import userapis from "./controllers/users/index.js"
import adminapis from "./controllers/admins/index.js"
import basicapis from "./controllers/basics/index.js"


app.get("/", (req, res) => {
    try {
        res.status(200).json({ msg : "Hello from status code"});
    }catch (error) {
        console.log(error);
        res.status(500).json({ msg: error});
    }
});

// User apis
app.use("/basics", basicapis);
app.use("/users", userapis);
app.use("/admins", adminapis);

app.listen(PORT,()=>{
    console.log(`Server is running at http://localhost:${PORT}`);
});