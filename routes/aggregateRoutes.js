const express = require('express');
const router = express.Router();
const aggregateController = require('../controllers/aggregateController');

// GET /api/policy/aggregate-by-user
router.get('/aggregate-by-user', aggregateController.aggregateByUser);

module.exports = router;