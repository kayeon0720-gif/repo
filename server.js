// server.js
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, "survey-data.json");

function readData() {
  try {
    const raw = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

app.post("/api/survey", (req, res) => {
  const body = req.body;
  const data = readData();

  const newItem = { ...body, createdAt: new Date().toISOString() };

  data.push(newItem);
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");

  res.json({ ok: true, saved: newItem });
});

app.get("/api/survey", (req, res) => {
  const data = readData();
  res.json(data);
});

app.listen(PORT, () => {
  console.log(`✔ 서버 실행됨: http://localhost:${PORT}`);
});
