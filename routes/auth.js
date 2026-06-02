const express = require("express");
const router = express.Router();
const User = require("../models/User");

// регистрация
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.json({ success: false, message: "Email уже существует" });
    }

    const user = new User({ name, email, password });
    await user.save();

    res.json({ success: true, message: "Регистрация успешна" });

  } catch (err) {
    res.status(500).json({ success: false, message: "Ошибка сервера" });
  }
});

module.exports = router;