const { Worker } = require('worker_threads');
const path = require('path');


function parseFileInWorker(filePath, originalName) {
  console.log("filePath, originalName :>> ", filePath, originalName);
return new Promise((resolve, reject) => {
const worker = new Worker(path.join(__dirname, '..', 'workers', 'fileParserWorker.js'), {
workerData: { filePath, originalName }
});


worker.on('message', (msg) => {
if (msg.success) resolve(msg.insertedCounts);
else reject(new Error(msg.error || 'worker failed'));
});
worker.on('error', reject);
worker.on('exit', (code) => {
if (code !== 0) reject(new Error(`Worker stopped with exit code ${code}`));
});
});
}


module.exports = { parseFileInWorker };