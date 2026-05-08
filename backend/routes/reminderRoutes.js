const express = require('express');
const router = express.Router();
const { getReminders, createReminder } = require('../controllers/reminderController');

router.get('/', getReminders);
router.post('/', createReminder);

module.exports = router;
