const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const PolicySchema = new Schema({
policyNumber: { type: String, index: true },
policyStartDate: Date,
policyEndDate: Date,
policyCategoryCollectionId: String,
companyId: { type: Schema.Types.ObjectId, ref: 'Carrier' },
userId: { type: Schema.Types.ObjectId, ref: 'User' },
createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Policy', PolicySchema);