const fs = require('fs-extra');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const tasksFilePath = path.join(__dirname, '../data/tasks.json');

const getTasks = async (req, res) => {
    try {
        const tasks = await fs.readJson(tasksFilePath);
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Error reading tasks', error });
    }
};

const createTask = async (req, res) => {
    try {
        const tasks = await fs.readJson(tasksFilePath);
        const newTask = {
            id: uuidv4(),
            ...req.body,
            status: req.body.status || 'pending',
            createdAt: new Date().toISOString()
        };
        tasks.push(newTask);
        await fs.writeJson(tasksFilePath, tasks, { spaces: 2 });
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ message: 'Error creating task', error });
    }
};

const updateTask = async (req, res) => {
    try {
        const tasks = await fs.readJson(tasksFilePath);
        const index = tasks.findIndex(t => t.id === req.params.id);
        if (index === -1) return res.status(404).json({ message: 'Task not found' });

        tasks[index] = { ...tasks[index], ...req.body };
        await fs.writeJson(tasksFilePath, tasks, { spaces: 2 });
        res.json(tasks[index]);
    } catch (error) {
        res.status(500).json({ message: 'Error updating task', error });
    }
};

const deleteTask = async (req, res) => {
    try {
        let tasks = await fs.readJson(tasksFilePath);
        tasks = tasks.filter(t => t.id !== req.params.id);
        await fs.writeJson(tasksFilePath, tasks, { spaces: 2 });
        res.json({ message: 'Task deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting task', error });
    }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
