const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const SchemaMsg = new Schema({
  message: String,
  datetime: Date,
  status: { type: String, enum: ['scheduled','done','failed'], default: 'scheduled' },
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('ScheduleMessage', SchemaMsg);