
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    app: "RAJU AI TRADER",
    status: "Backend Running"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "RAJU AI TRADER Server Ready"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`RAJU AI TRADER running on ${PORT}`);
});
