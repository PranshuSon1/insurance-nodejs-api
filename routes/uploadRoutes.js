const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const uploadController = require('../controllers/uploadController');


const upload = multer({ dest: path.join(__dirname, '..', 'uploads') });


// POST /api/upload
router.post('/', upload.single('file'), uploadController.uploadFile);


module.exports = router;