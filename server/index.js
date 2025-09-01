import express from "express";

const router = express.Router();

router.get("/getalladmin", (req, res) => {
    try {
        res.status(200).json({ msg : "Hello from status code"});
    }catch (error) {
        console.log(error);
        res.status(500).json({ msg: error});
    }
});

router.post("/register", (req, res) => {
    try {
        res.status(200).json({ msg : "admin registred successfully"});
    }catch (error) {
        console.log(error);
        res.status(500).json({ msg: error});
    }
});

router.put("/update", (req, res) => {
    try {
        res.status(200).json({ msg : "admin update successfully"});
    }catch (error) {
        console.log(error);
        res.status(500).json({ msg: error});
    }
});

router.delete("/delete", (req, res) => {
    try {
        res.status(200).json({ msg : "admin is deleted"});
    }catch (error) {
        console.log(error);
        res.status(500).json({ msg: error});
    }
});

export default router