
// Import Express module
const express = require('express');

// Create Express application
const app = express();

// Home route
app.get('/', (req, res) => {
    res.send('Hello, World!');
});

// Welcome route
app.get('/welcome', (req, res) => {
    res.send('Welcome to Node.js!');
});

// About route
app.get('/about', (req, res) => {
    res.send('This is About Page');
});

// Start server on port 1337
app.listen(1337, () => {
    console.log('Server is running on port 1337');
});
