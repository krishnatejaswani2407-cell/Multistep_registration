const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const RegistrationSession =
require("./models/RegistrationSession");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
    "mongodb://localhost:27017/multistepdb"
);

console.log("MongoDB Connected");


// CREATE

app.post("/session", async (req, res) => {

    const session =
        new RegistrationSession(req.body);

    await session.save();

    res.json(session);
});


// READ ALL

app.get("/session", async (req, res) => {

    const sessions =
        await RegistrationSession.find();

    res.json(sessions);
});


// READ ONE

app.get("/session/:id", async (req, res) => {

    const session =
        await RegistrationSession.findById(
            req.params.id
        );

    res.json(session);
});


// UPDATE

app.put("/session/:id", async (req, res) => {

    const session =
        await RegistrationSession.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

    res.json(session);
});


// DELETE

app.delete("/session/:id", async (req, res) => {

    await RegistrationSession.findByIdAndDelete(
        req.params.id
    );

    res.json({
        message: "Deleted"
    });
});


app.listen(5000, () => {

    console.log(
        "Node Server Running On Port 5000"
    );
});