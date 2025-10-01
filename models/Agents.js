const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const AgentSchema = new Schema({
name: { type: String, index: true },
licenseNumber: String,
phone: String,
email: String,
address: String,
createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Agent', AgentSchema);