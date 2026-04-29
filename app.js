const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");

// MongoDB Connection (NON-SRV connection string)
mongoose.connect("mongodb://nimra:TaskApp123@ac-ineqwz4-shard-00-00.ecm6ry5.mongodb.net:27017,ac-ineqwz4-shard-00-01.ecm6ry5.mongodb.net:27017,ac-ineqwz4-shard-00-02.ecm6ry5.mongodb.net:27017/?ssl=true&replicaSet=atlas-9b49xo-shard-0&authSource=admin&appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Temporary memory storage (we will replace with MongoDB CRUD next)
const TaskSchema = new mongoose.Schema({
    title: String
});

const Task = mongoose.model("Task", TaskSchema);

// HOME PAGE
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// GET ALL TASKS
app.get("/api/tasks", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});

// ADD TASK
app.post("/api/tasks", async (req, res) => {
    const task = new Task({ title: req.body.title });
    await task.save();
    res.json(task);
});

// DELETE TASK
app.delete("/api/tasks/:id", async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: "Task deleted" });
});

// UPDATE TASK
app.put("/api/tasks/:id", async (req, res) => {
    const updatedTask = await Task.findByIdAndUpdate(
        req.params.id,
        { title: req.body.title },
        { new: true }
    );

    res.json(updatedTask);
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});