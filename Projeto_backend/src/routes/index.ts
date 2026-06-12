import express from "express";

const router = express.Router();

router.get("/", (req, res) => {

    let name = "Israel Cardoso";
    let age = 12;

    res.json({ name, age });

});

export default router;