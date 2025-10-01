const path = require('path');
const workerService = require('../services/workerService');


exports.uploadFile = async (req, res) => {
try {
if (!req.file) return res.status(400).json({ error: 'file required (field name: file)' });


const absolutePath = req.file.path;
const result = await workerService.parseFileInWorker(absolutePath, req.file.originalname);
res.json({ success: true, insertedCounts: result });
} catch (err) {
console.error(err);
res.status(500).json({ error: err.message });
}
};