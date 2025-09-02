const mongoose = require("mongoose");

// Book Shcema

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, ["User name is required"]] },
    email: {
      type: String,
      required: [true, ["Email is required"]],
      unique: true,
      lowercase: true,
      trim: true,
    },
    isStudent: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

module.exports = User;
