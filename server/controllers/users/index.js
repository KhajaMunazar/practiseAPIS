import express from "express";

const router = express.Router();

router.get("/getallusers", (req, res) => {
    try {
        res.status(200).json({ msg : "Hello from user"});
    }catch (error) {
        console.log(error);
        res.status(500).json({ msg: error});
    }
});

router.post("/register", (req, res) => {
    try {
        res.status(200).json({ msg : "user registred successfully"});
    }catch (error) {
        console.log(error);
        res.status(500).json({ msg: error});
    }
});

router.put("/update", (req, res) => {
    try {
        res.status(200).json({ msg : "user update successfully"});
    }catch (error) {
        console.log(error);
        res.status(500).json({ msg: error});
    }
});

router.delete("/delete", (req, res) => {
    try {
        res.status(200).json({ msg : "user is deleted"});
    }catch (error) {
        console.log(error);
        res.status(500).json({ msg: error});
    }
});

export default router