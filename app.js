require("dotenv").config();
const express = require("express");
const app = express();

const mongoose = require("mongoose");
app.use(express.json());

const port = process.env.port || 3000;
async function dbconnection(){

    try {
        await mongoose.connect(process.env.URL)
            console.log(process.env.URL);
            console.log('Connected!');

    } catch (error) {
         console.log(error);
    }
}
dbconnection();


const Task = require("./models/task")

app.post("/task", async(req, res) =>{
    try {
        const {title,iscompeleted}= req.body;
        if(!title){
            res.status(400).json({
            msg: "data is missed",
        });  
        }
        const task = await Task.create({
            title,
            iscompeleted,
        });
         res.status(201).json({
            msg: "Done created",
            data:task
        });
    } catch (error) {
        
    }
});


app.get("/task", async(req,res) =>{
try {
    const tasks = await Task.find()

    res.json({
        data: tasks,
    });
} catch (error) {
    
}
});


app.listen(port,()=>{
    console.log(`server is running at port ${port}`);
    
});


