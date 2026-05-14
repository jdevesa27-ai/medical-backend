const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const CALA_API_KEY = process.env.CALA_API_KEY;

app.get("/", (req, res) => {
  res.json({
    message: "Medical backend with Cala.ai chat is running",
    example: "/medical/chat"
  });
});

app.post("/medical/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    if (!userMessage) {
      return res.status(400).json({
        error: "Missing message"
      });
    }

    if (!CALA_API_KEY) {
      return res.status(500).json({
        error: "Missing Cala API key on server"
      });
    }

    const calaResponse = await fetch("https://api.cala.ai/v1/knowledge/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-KEY": CALA_API_KEY
      },
      body: JSON.stringify({
        input: userMessage
      })
    });

    const data = await calaResponse.json();

    if (!calaResponse.ok) {
      return res.status(calaResponse.status).json({
        error: "Cala API error",
        details: data
      });
    }

    res.json({
      answer: data.answer || data.output || data.result || JSON.stringify(data, null, 2),
      raw: data
    });

  } catch (error) {
    res.status(500).json({
      error: "Server error",
      details: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Medical backend running on port ${PORT}`);
});
