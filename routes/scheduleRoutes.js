const express = require('express');
const router = express.Router();
const scheduleController = require('../controllers/scheduleController');

// POST /api/schedule { message, datetime }
router.post('/schedule', scheduleController.createSchedule);

module.exports = router;