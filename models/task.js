const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
    },
    iscompeleted:{
        type: Boolean,
        default: false,
    }
},{timestamps: true});

const task = mongoose.model("Task", taskSchema)

module.exports = task;