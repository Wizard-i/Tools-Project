const fs = require('fs-extra');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const remindersFilePath = path.join(__dirname, '../data/reminders.json');

const getReminders = async (req, res) => {
    try {
        const reminders = await fs.readJson(remindersFilePath);
        res.json(reminders);
    } catch (error) {
        res.status(500).json({ message: 'Error reading reminders', error });
    }
};

const createReminder = async (req, res) => {
    try {
        const reminders = await fs.readJson(remindersFilePath);
        const newReminder = {
            id: uuidv4(),
            ...req.body,
            createdAt: new Date().toISOString()
        };
        reminders.push(newReminder);
        await fs.writeJson(remindersFilePath, reminders, { spaces: 2 });
        res.status(201).json(newReminder);
    } catch (error) {
        res.status(500).json({ message: 'Error creating reminder', error });
    }
};

module.exports = { getReminders, createReminder };
