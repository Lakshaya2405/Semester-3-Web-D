const express = require('express');
const app = express();

app.use(express.json());

// Employee array
let employees = [
    { id: 1, name: "Rahul", salary: 30000 },
    { id: 2, name: "Aman", salary: 40000 }
];

// GET - Display all employees
app.get('/employees', (req, res) => {
    res.json(employees);
});

// POST - Add a new employee
app.post('/employees', (req, res) => {
    const employee = req.body;
    employees.push(employee);

    res.send("Employee added successfully");
});

// PUT - Update employee using ID
app.put('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (employee) {
        employee.name = req.body.name;
        employee.salary = req.body.salary;

        res.send("Employee updated successfully");
    } else {
        res.status(404).send("Employee not found");
    }
});

// DELETE - Remove employee using ID
app.delete('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    employees = employees.filter(emp => emp.id !== id);

    res.send("Employee deleted successfully");
});

// Start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});