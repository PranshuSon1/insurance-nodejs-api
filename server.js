const express = require('express');
const morgan = require('morgan');
const bodyParser = require('body-parser');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();


const db = require('./config/db');
const cpuMonitor = require('./services/cpuMoniter');


// Routes
const uploadRoutes = require('./routes/uploadRoutes');
const searchRoutes = require('./routes/searchRoutes');
const aggregateRoutes = require('./routes/aggregateRoutes');
const scheduleRoutes = require('./routes/scheduleRoutes');


const app = express();
app.use(morgan('dev'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


// Ensure uploads dir exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);


app.use('/api/upload', uploadRoutes);
app.use('/api/policy', searchRoutes);
app.use('/api/policy', aggregateRoutes);
app.use('/api', scheduleRoutes);


app.get('/', (req, res) => res.json({ ok: true, message: 'Insurance API Running' }));


const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, async () => {
console.log(`Server started on port ${PORT}`);
// start CPU monitor
const interval = parseInt(process.env.CPU_CHECK_INTERVAL_MS || '5000', 10);
const threshold = parseInt(process.env.CPU_THRESHOLD_PERCENT || '70', 10);
cpuMonitor.start(interval, threshold);
// load schedules
const scheduleService = require('./services/scheduleService');
scheduleService.loadAndScheduleAll().catch(err => console.error(err));
});


module.exports = server;