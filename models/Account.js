const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const AccountSchema = new Schema({
name: String,
userId: { type: Schema.Types.ObjectId, ref: 'User' },
account_type: String,
createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Account', AccountSchema);