const express = require("express");
const router = express.Router();

const Help =
    require("../models/Help");

router.get("/", async (req, res) => {

    const data =
        await Help.find();

    res.json(data);
});

router.post("/", async (req, res) => {

    const help =
        await Help.create(req.body);

    res.json(help);
});

module.exports = router;