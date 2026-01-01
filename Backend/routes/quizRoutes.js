const express = require('express');
const router = express.Router();
const { verifyToken, adminOnly } = require('../middleware/authMiddleware');
const db = require('../config/db');

// Add Quiz
router.post('/add', verifyToken, adminOnly, (req, res) => {
  const { title, description, timer } = req.body;
  const sql = "INSERT INTO quiz (title, description, timer) VALUES (?, ?, ?)";
  db.query(sql, [title, description, timer], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Quiz added", quizId: result.insertId });
  });
});

// Edit Quiz
router.put('/edit/:id', verifyToken, adminOnly, (req, res) => {
  const { id } = req.params;
  const { title, description, timer } = req.body;
  const sql = "UPDATE quiz SET title=?, description=?, timer=? WHERE id=?";
  db.query(sql, [title, description, timer, id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Quiz updated" });
  });
});

// Delete Quiz
router.delete('/delete/:id', verifyToken, adminOnly, (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM quiz WHERE id=?", [id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Quiz deleted" });
  });
});

// Get all quizzes (for User or Admin)
router.get('/', verifyToken, (req, res) => {
  db.query("SELECT * FROM quiz", (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

module.exports = router;
