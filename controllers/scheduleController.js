const ScheduleMessage = require('../models/ScheduleMessage') || require('../models/ScheduleMessage');
const scheduleService = require('../services/scheduleService');

exports.createSchedule = async (req, res) => {
  try {
    const { message, datetime } = req.body;
    if (!message || !datetime) return res.status(400).json({ error: 'message and datetime required' });

    const when = new Date(datetime);
    if (isNaN(when.getTime())) return res.status(400).json({ error: 'invalid datetime' });

    const sched = await ScheduleMessage.create({ message, datetime: when, status: 'scheduled' });
    scheduleService.scheduleJob(sched);
    res.json({ success: true, scheduleId: sched._id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'internal error' });
  }
};