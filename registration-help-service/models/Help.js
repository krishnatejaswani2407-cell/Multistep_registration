const mongoose = require("mongoose");

const HelpSchema = new mongoose.Schema({
    fieldName: String,
    helpText: String
});

module.exports =
    mongoose.model(
        "Help",
        HelpSchema
    );