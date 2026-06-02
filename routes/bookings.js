const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");

router.post("/", async (req, res) => {
  try {

    const booking = new Booking(req.body);

    await booking.save();

    res.json({
      success: true
    });

  } catch (error) {

    res.status(500).json({
      success: false
    });

  }
});

module.exports = router;