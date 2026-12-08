const mongoose = require('mongoose');
const bcrypt = require("bcrypt");

const userScehma = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  mobile: {
    type: Number,
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
});

userScehma.pre("save", async function () {
  const user = this;

  if (!this.isModified("password")) return;
  try {
    //hash password generation
    const salt = await bcrypt.genSalt(10);

    //hash password
    const hashedPassword = await bcrypt.hash(user.password, salt);

    //override the plain password with hashed one
    this.password = hashedPassword;
  } catch (err) {
    return err;
  }
});

userScehma.methods.comparePassword = async function name(userPassword) {
  try {
    //compare the provided password with the hased password

    const isMatch = await bcrypt.compare(userPassword, this.password);
    return isMatch;
  } catch (err) {
    throw err;
  }
};

const User = mongoose.model("User", userScehma);
module.exports = User;
