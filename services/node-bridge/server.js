require("dotenv").config();

const express = require("express");
const OpenAI = require("openai");
const rateLimit = require("express-rate-limit");
const morgan = require("morgan");
const winston = require("winston");

const app = express();

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({
      filename: "logs/app.log"
    })
  ]
});

app.use(
  morgan("combined", {
    stream: {
      write: (message) => {
        logger.info(message.trim());
      }
    }
  })
);

app.use(express.json());
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10,
  message: {
    success: false,
    error: "Too many requests. Please try again later."
  }
});

app.use(limiter);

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

function ensureOpenAI(req, res, next) {
  if (!openai) {
    return res.status(503).json({
      success: false,
      error: "OpenAI service unavailable"
    });
  }

  next();
}

function sanitizeInput(req, res, next) {
  if (req.body && typeof req.body === "object") {
    for (const key in req.body) {
      if (typeof req.body[key] === "string") {
        req.body[key] = req.body[key]
          .trim()
          .replace(/[<>]/g, "")
          .slice(0, 500);
      }
    }
  }

  next();
}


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
app.post("/process", sanitizeInput, ensureOpenAI, async (req, res) => {
  try {
    const userData = req.body;
    logger.info("AI request received", {
  endpoint: "/process",
  payload: userData
});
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

    logger.info("AI response sent", {
    endpoint: "/process"
    });


    res.json({
      success: true,
      recommendation: response.choices[0].message.content
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});



app.get("/stream", ensureOpenAI, async (req, res) => {
  try {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    logger.info("Stream started");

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

    logger.info("Stream completed");

    res.end();

  } catch (error) {
    console.error(error);

    logger.error("Stream failed", {
      error: error.message
    });

    res.write(`data: Error - ${error.message}\n\n`);
    res.end();
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Node Bridge running on port ${PORT}`);
});