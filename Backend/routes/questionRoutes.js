const express = require('express');
const router = express.Router();
const { verifyToken, adminOnly } = require('../middleware/authMiddleware');
const db = require('../config/db');

// Add Question
router.post('/add', verifyToken, adminOnly, (req, res) => {
  const { quiz_id, question_text, option1, option2, option3, option4, answer } = req.body;
  const sql = "INSERT INTO question (quiz_id, question_text, option1, option2, option3, option4, answer) VALUES (?, ?, ?, ?, ?, ?, ?)";
  db.query(sql, [quiz_id, question_text, option1, option2, option3, option4, answer], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Question added" });
  });
});

// Get all questions of a quiz
router.get('/:quizId', verifyToken, (req, res) => {
  const { quizId } = req.params;
  db.query("SELECT * FROM question WHERE quiz_id=?", [quizId], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

module.exports = router;
