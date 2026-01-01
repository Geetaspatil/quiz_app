require("dotenv").config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();

// ==================
// MIDDLEWARE
// ==================
app.use(cors());
app.use(express.json());

// ==================
// DATABASE CONNECTION
// ==================
const db = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '2002',
  database: process.env.DB_NAME || 'quiz_app'
});

db.connect(err => {
  if (err) {
    console.error("❌ MySQL connection error:", err);
    process.exit(1);
  }
  console.log("✅ Connected to MySQL database");
});
const dashboardRoutes = require('./routes/dashboardRoutes');

app.use('/api/dashboard', dashboardRoutes);

// Make db accessible in controllers
app.use((req, res, next) => {
  req.db = db;
  next();
});

// ==================
// ROUTE IMPORTS
// ==================
//const authRoutes = require('./routes/authRoutes');
const authRoutes = require("./routes/authRoutes");
// app.use("/api/auth", authRoutes);

const quizRoutes = require('./routes/quizRoutes');
const questionRoutes = require('./routes/questionRoutes');
const resultRoutes = require('./routes/resultRoutes');

// ==================
// ROUTE MIDDLEWARE
// ==================
app.use('/api/auth', authRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/question', questionRoutes);
app.use('/api/result', resultRoutes);

// ==================
// TEST ROUTE
// ==================
app.get('/', (req, res) => res.send('Server is running'));

// ==================
// 404 CATCH-ALL
// ==================
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found', path: req.originalUrl });
});

// ==================
// START SERVER
// ==================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
