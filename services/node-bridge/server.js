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
/*app.post("/chat", async (req, res) => {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: "Reply with exactly: OK"
        }
      ],
      max_tokens: 5
    });

    res.json({
      success: true,
      reply: response.choices[0].message.content
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});*/
app.post("/process", async (req, res) => {
  try {
    const userData = req.body;
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: `Given this user data, recommend a menu item: ${JSON.stringify(userData)}`
        }
      ],
      max_tokens: 100
    });
    res.json({
      success: true,
      recommendation: response.choices[0].message.content
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.get("/stream", async (req, res) => {
  try {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: "Reply with exactly: Streaming Working"
        }
      ],
      stream: true
    });

    for await (const chunk of stream) {
      const content = chunk.choices?.[0]?.delta?.content;

      if (content) {
        res.write(`data: ${content}\n\n`);
      }
    }

    res.end();

  } catch (error) {
    console.error(error);

    res.write(`data: Error - ${error.message}\n\n`);
    res.end();
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Node Bridge running on port ${PORT}`);
});