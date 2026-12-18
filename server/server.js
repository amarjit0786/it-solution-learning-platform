require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes")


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

// auth Routes

app.use("/api/auth",authRoutes);

//server

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    
    await connectDB();
  
    app.listen(PORT, () => {
      console.log(`server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("server startup failed:",error.message);
    process.exit(1);
  }
};
startServer();
