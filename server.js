const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");

// Load enviroment variable from .env file
dotenv.config();

// !Express instace
const app = express();
const PORT = 5000;

// ?Connect to DB
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("mongoDb connected!");
  })
  .catch((err) => {
    console.log(err);
  });
// Middlewares
app.use(express.json());
// ! Routes
// Create book
app.post("/api/v1/books", async (req, res) => {
  console.log(req.body);
});

//! Start the server
app.listen(PORT, () => {
  console.log(`Server is runnding on the port: http://localhost:${PORT}`);
});
