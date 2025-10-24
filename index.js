const express = require('express');
const app = express();
require('dotenv').config();

app.use(express.json());

// Custom middleware to log requests
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// GET /
app.get('/', (req, res) => {
    res.send('My Week 2 API!');
});

// POST /user
app.post('/user', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).send('Missing name or email');
    }
    res.send(`Hello, ${name}!`);
});

// GET /user/:id
app.get('/user/:id', (req, res) => {
    const { id } = req.params;
    res.send(`User ${id} profile`);
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});