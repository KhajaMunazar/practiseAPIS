import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
    try {
        res.status(200).json({ msg : "Hello from status code"});
    }catch (error) {
        console.log(error);
        res.status(500).json({ msg: error});
    }
});


router.get("/hey", (req, res) => {
    try {
        res.status(200).json({ msg : "Hey from Master"});
    }catch (error) {
        console.log(error);
        res.status(500).json({ msg: error});
    }
});

export default router