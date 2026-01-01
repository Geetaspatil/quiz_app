const express = require('express');
const router = express.Router();
const { verifyToken, adminOnly } = require('../middleware/authMiddleware');
const db = require('../config/db');

// Admin stats
router.get('/admin', verifyToken, adminOnly, (req, res) => {
  db.query("SELECT COUNT(*) AS totalQuizzes FROM quiz", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ totalQuizzes: results[0].totalQuizzes });
  });
});

// User dashboard
router.get('/user', verifyToken, (req, res) => {
  db.query("SELECT * FROM quiz", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ quizzes: results });
  });
});

module.exports = router;
