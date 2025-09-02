const dotenv = require("dotenv");
const mongoose = require("mongoose");

// Load enviromennt variables from .env file
dotenv.config();

// Connect to DB
// mongoose
//   .connect(process.env.MONGODB_URL)
//   .then(() => {
//     console.log("MongoDB connected");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

const connectedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("DB connected successfully");
  } catch (error) {
    console.log(error);
  }
};

module.exports = connectedDB;
