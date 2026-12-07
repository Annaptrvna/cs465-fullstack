const mongoose = require("mongoose");
require("../models/travlr");

const Model = mongoose.model("trips");

// GET: /trips - lists all the trips
const tripsList = async (req, res) => {
  try {
    const q = await Model.find({}).exec();

    if (!q || q.length === 0) {
      return res.status(404).json({
        message: "No trips found",
      });
    }

    return res.status(200).json(q);
  } catch (err) {
    return res.status(500).json({
      message: "Error retrieving trips",
      error: err.message,
    });
  }
};

// GET: /trips/:tripCode - lists a single trip
const tripsFindByCode = async (req, res) => {
  try {
    const q = await Model.find({ code: req.params.tripCode }).exec();

    if (!q || q.length === 0) {
      return res.status(404).json({
        message: "Trip not found",
      });
    } else {
      return res.status(200).json(q);
    }
  } catch (err) {
    return res.status(500).json({
      message: "Error retrieving trip",
      error: err.message,
    });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
};
