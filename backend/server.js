const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

// connect DB FIRST
connectDB();

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes (IMPORTANT FIX: proper API prefix)
app.use("/api/auth", require("./routes/auth"));
app.use("/api/items", require("./routes/items"));

app.get("/", (req, res) => {
  res.send("API Running...");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));