const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Ensure Database File Exists
const dbPath = path.join(__dirname, 'db.json');
if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, '[]', 'utf8');
}

// Routes
app.use('/api/trips', require('./routes/trips'));

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 API Server running on port ${PORT}`));