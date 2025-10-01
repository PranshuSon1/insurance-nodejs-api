const Policy = require("../models/Policy");

exports.aggregateByUser = async (req, res) => {
  try {
    const agg = await Policy.aggregate([
      {
        $group: {
          _id: "$userId",
          policies: { $push: "$$ROOT" },
          count: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: { path: "$user", preserveNullAndEmptyArrays: true } },
      {
        $project: {
          user: { firstName: 1, lastName: 1, email: 1 },
          count: 1,
          policies: 1,
        },
      },
    ]);
    res.json(agg);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "internal error" });
  }
};