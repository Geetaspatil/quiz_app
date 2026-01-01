const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const db = require('../config/db');

// Submit quiz
router.post('/submit', verifyToken, (req, res) => {
  const { quiz_id, score } = req.body;
  const sql = "INSERT INTO user_attempts (user_id, quiz_id, score) VALUES (?, ?, ?)";
  db.query(sql, [req.user.id, quiz_id, score], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Quiz submitted successfully" });
  });
});

// Get user's past attempts
router.get('/history', verifyToken, (req, res) => {
  const sql = "SELECT * FROM user_attempts WHERE user_id=?";
  db.query(sql, [req.user.id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

module.exports = router;
