
const express = require("express");
const cors = require("cors");
const http = require("http");
const { WebSocketServer } = require("ws");
require("dotenv").config();

const app = express();
const server = http.createServer(app);

const wss = new WebSocketServer({ server });

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    app: "RAJU AI TRADER",
    status: "Backend Running",
    version: "1.0.0"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "RAJU AI TRADER Server Ready"
  });
});

app.get("/api/market", (req, res) => {
  res.json({
    nifty: null,
    bankNifty: null,
    connection: "Waiting for Angel One API"
  });
});

app.get("/api/indicators", (req, res) => {
  res.json({
    MACD: "Waiting",
    RSI: "Waiting",
    VWAP: "Waiting",
    ADX: "Waiting"
  });
});

wss.on("connection", (ws) => {
  ws.send(JSON.stringify({
    type: "STATUS",
    message: "RAJU AI TRADER Connected"
  }));

  ws.on("error", (error) => {
    console.error("WebSocket error:", error.message);
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("RAJU AI TRADER running on port " + PORT);
});
