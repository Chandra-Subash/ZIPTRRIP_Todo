const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(cors({
  origin: 'https://ziptrrip-todo-lake.vercel.app', 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  credentials: true 
}));

app.use(express.json());

const filePath = path.join(__dirname, "data", "todos.json");

// Home Route
app.get("/", (req, res) => {
    res.send("Todo Backend is Running");
});

// Get All Todos
app.get("/todos", (req, res) => {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Unable to read todos." });
        }

        res.json(JSON.parse(data));
    });
});
// Add New Todo
app.post("/todos", (req, res) => {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Unable to read todos." });
        }

        const todos = JSON.parse(data);

        const newTodo = {
            id: Date.now(),
            title: req.body.title,
            description: req.body.description,
            completed: false
        };

        todos.push(newTodo);

        fs.writeFile(filePath, JSON.stringify(todos, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ message: "Unable to save todo." });
            }

            res.status(201).json(newTodo);
        });
    });
});
// Get Todo By ID
app.get("/todos/:id", (req, res) => {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Unable to read todos." });
        }

        const todos = JSON.parse(data);
        const id = Number(req.params.id);

        const todo = todos.find(item => item.id === id);

        if (!todo) {
            return res.status(404).json({ message: "Todo not found." });
        }

        res.json(todo);
    });
});
// Update Todo
app.put("/todos/:id", (req, res) => {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Unable to read todos." });
        }

        let todos = JSON.parse(data);
        const id = Number(req.params.id);

        const index = todos.findIndex(item => item.id === id);

        if (index === -1) {
            return res.status(404).json({ message: "Todo not found." });
        }

        todos[index] = {
            ...todos[index],
            title: req.body.title,
            description: req.body.description,
            completed: req.body.completed
        };

        fs.writeFile(filePath, JSON.stringify(todos, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ message: "Unable to update todo." });
            }

            res.json(todos[index]);
        });
    });
});
// Delete Todo
app.delete("/todos/:id", (req, res) => {
    fs.readFile(filePath, "utf8", (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Unable to read todos." });
        }

        let todos = JSON.parse(data);
        const id = Number(req.params.id);

        const filteredTodos = todos.filter(item => item.id !== id);

        fs.writeFile(filePath, JSON.stringify(filteredTodos, null, 2), (err) => {
            if (err) {
                return res.status(500).json({ message: "Unable to delete todo." });
            }

            res.json({ message: "Todo deleted successfully." });
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
