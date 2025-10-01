const express = require('express');
const router = express.Router();
const searchController = require('../controllers/searchController');

// GET /api/policy/search?username=
router.get('/search', searchController.searchByUsername);

module.exports = router;