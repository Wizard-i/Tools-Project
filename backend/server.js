const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');
const reminderRoutes = require('./routes/reminderRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/tasks', taskRoutes);
app.use('/reminders', reminderRoutes);

// Simple Auth placeholder (since logic is frontend-based per requirements)
app.post('/login', (req, res) => {
    // In this simple version, we trust the frontend
    res.json({ message: 'Login successful', user: { username: req.body.username } });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
