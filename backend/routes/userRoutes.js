const express = require("express");
const { generateToken } = require("../jwt");
const User = require("../models/user");
const router = express.Router();

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, mobile } = req.body;

    if (!name || !email || !password || !mobile)
      res.status(400).json({ error: "All feilds are required" });

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        error: "User with same Email Address and Password are already exists",
      });
    }

    const newUser = new User({
      name,
      email,
      password,
      mobile,
    });
    const response = await newUser.save();

    const payload = {
      id: response._id,
      role: response.role,
    };
    console.log(JSON.stringify(payload));
    const token = generateToken(payload);

     res.json({ token });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: "Email and Password are required" });
    }

    const user = await User.findOne({ email });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: "invalid email or password" });
    }

    const payload = {
      id: user.id,
      role:user.role
    };
    const token = generateToken(payload);

    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
