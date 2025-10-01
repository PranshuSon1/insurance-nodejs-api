const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const CategorySchema = new Schema({
category_name: { type: String, index: true },
collectionId: String,
createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Category', CategorySchema);