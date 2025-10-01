const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const UserSchema = new Schema({
firstName: String,
lastName: String,
dob: Date,
address: String,
phone: String,
state: String,
zip: String,
email: { type: String, index: true, unique: false },
gender: String,
userType: String,
createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('User', UserSchema);