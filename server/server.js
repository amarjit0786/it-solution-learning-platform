const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();

//middleware
app.use(cors());
app.use(express.json());

//test
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "IT solution Backend is Running!",
  });
});

//server

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`);
  });
};
startServer();
