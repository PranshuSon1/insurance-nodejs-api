const ScheduleMessage = require('../models/ScheduleMessage');

const jobs = new Map();

function scheduleJob(scheduleDoc) {
  const id = String(scheduleDoc._id);
  const when = new Date(scheduleDoc.datetime);
  const now = new Date();
  const ms = when.getTime() - now.getTime();
  if (ms <= 0) {
    // run immediately
    return runJob(scheduleDoc);
  }

  if (jobs.has(id)) clearTimeout(jobs.get(id));

  const t = setTimeout(async () => {
    await runJob(scheduleDoc);
    jobs.delete(id);
  }, ms);

  jobs.set(id, t);
}

async function runJob(scheduleDoc) {
  try {
    // Here you can insert the message to a desired collection. We update status to done.
    await ScheduleMessage.updateOne({ _id: scheduleDoc._id }, { status: 'done' });
    console.log('Ran scheduled job:', scheduleDoc._id, scheduleDoc.message);
  } catch (err) {
    console.error('Failed scheduled job', err);
    await ScheduleMessage.updateOne({ _id: scheduleDoc._id }, { status: 'failed' });
  }
}

async function loadAndScheduleAll() {
  const pending = await ScheduleMessage.find({ status: 'scheduled' });
  for (const s of pending) scheduleJob(s);
}

module.exports = { scheduleJob, loadAndScheduleAll };