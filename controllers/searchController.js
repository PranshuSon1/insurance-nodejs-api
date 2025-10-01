const User = require('../models/User');
const Policy = require('../models/Policy');

exports.searchByUsername = async (req, res) => {
  try {
    const { username } = req.query;
    if (!username) return res.status(400).json({ error: 'username query param required' });

    const users = await User.find({ firstName: { $regex: `^${username}`, $options: 'i' } });
    if (!users.length) return res.json({ policies: [] });

    const userIds = users.map(u => u._id);
    const policies = await Policy.find({ userId: { $in: userIds } }).populate('companyId userId');
    res.json({ policies });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'internal error' });
  }
};