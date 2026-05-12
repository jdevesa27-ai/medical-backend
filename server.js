const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.json({
    message: "Medical backend is running",
    example: "/medical/lookup?q=pacemaker"
  });
});

app.get("/medical/lookup", (req, res) => {
  const query = req.query.q;

  const medicalData = {
    pacemaker: {
      term: "Pacemaker",
      description: "A pacemaker is an implanted device that helps control abnormal heart rhythms.",
      disclaimer: "Educational information only. Not medical advice."
    },
    lbbap: {
      term: "Left Bundle Branch Area Pacing",
      description: "LBBAP is a pacing technique that attempts to stimulate the heart's conduction system more physiologically.",
      disclaimer: "Educational information only. Not medical advice."
    },
    arrhythmia: {
      term: "Arrhythmia",
      description: "An arrhythmia is an irregular heart rhythm that may be too fast, too slow, or inconsistent.",
      disclaimer: "Educational information only. Not medical advice."
    }
  };

  if (!query) {
    return res.json({
      message: "Please provide a medical term.",
      example: "/medical/lookup?q=pacemaker"
    });
  }

  const result = medicalData[query.toLowerCase()];

  if (!result) {
    return res.status(404).json({
      error: "Medical term not found",
      searched: query
    });
  }

  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Medical backend running on port ${PORT}`);
});
