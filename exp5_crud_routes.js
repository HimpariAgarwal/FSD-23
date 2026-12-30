const express = require('express');
const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Aman" },
    { id: 2, name: "Riya" }
];

// GET
app.get('/students', (req, res) => {
    res.json(students);
});

// POST
app.post('/students', (req, res) => {
    students.push(req.body);
    res.send("Student added");
});

// PUT
app.put('/students/:id', (req, res) => {
    const id = Number(req.params.id);
    students = students.map(s =>
        s.id === id ? req.body : s
    );
    res.send("Student updated");
});

// DELETE
app.delete('/students/:id', (req, res) => {
    const id = Number(req.params.id);
    students = students.filter(s => s.id !== id);
    res.send("Student deleted");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});