const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 4000;
const DATA_FILE = path.join(__dirname, 'cloud-data.json');

app.use(cors());
app.use(express.json());

if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({ value: '' }));
}

app.get('/api/data', (req, res) => {
  const raw = fs.readFileSync(DATA_FILE, 'utf-8');
  res.json(JSON.parse(raw));
});

app.post('/api/data', (req, res) => {
  const { value } = req.body;
  fs.writeFileSync(DATA_FILE, JSON.stringify({ value }));
  res.json({ success: true, value });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Private cloud running on port ${PORT}`);
});

