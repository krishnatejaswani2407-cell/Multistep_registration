const mongoose = require("mongoose");

const RegistrationSessionSchema = new mongoose.Schema({
    userId: Number,
    step: Number,
    data: Object
});

module.exports = mongoose.model(
    "RegistrationSession",
    RegistrationSessionSchema
);