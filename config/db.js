const mongoose = require('mongoose');
require('dotenv').config();
require('../models/Account')
require('../models/Agents');
require('../models/Carrier');
require('../models/Category')
require('../models/Policy');
require('../models/ScheduleMessage');
require('../models/User');


const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/insurance_db';


mongoose.set('strictQuery', false);


mongoose.connect(MONGODB_URI, { })
.then(() => console.log('MongoDB connected'))
.catch(err => {
console.error('MongoDB connection error', err);
process.exit(1);
});


module.exports = mongoose;