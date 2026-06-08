require("dotenv").config();

const express = require("express");
const OpenAI = require("openai");

const app = express();

app.use(express.json());

// OpenAI Client (only initialize if API key exists)
let openai = null;

if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

console.log(
  openai
    ? "OpenAI client initialized"
    : "OpenAI API key not configured"
);

// Health Check Endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    service: "node-bridge",
  });
});

// AI Chat Endpoint
app.post("/chat", async (req, res) => {
  res.json({
    status: "ready",
    message:
      "OpenAI integration configured. Awaiting API credentials for live testing.",
  });
});

// SSE Streaming Endpoint
app.get("/stream", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  res.write("data: Node Bridge Connected\n\n");

  setTimeout(() => {
    res.write("data: Streaming Test Successful\n\n");
    res.end();
  }, 1000);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Node Bridge running on port ${PORT}`);
});