const db = require("../config/db");

// ==========================
// SUBMIT QUIZ (Store Result)
// ==========================
const submitResult = (req, res) => {
  const { quizId, score } = req.body;
  const userId = req.user.id;

  if (!quizId || score == null) {
    return res.status(400).json({ message: "quizId and score are required" });
  }

  const sql = `
    INSERT INTO results (user_id, quiz_id, score, attempted_at)
    VALUES (?, ?, ?, NOW())
  `;

  db.query(sql, [userId, quizId, score], (err, result) => {
    if (err) return res.status(500).json({ message: "DB error", error: err });

    res.status(201).json({
      message: "Result submitted successfully",
      resultId: result.insertId
    });
  });
};

// ==========================
// GET USER RESULTS
// ==========================
const getUserResults = (req, res) => {
  const userId = req.params.userId;

  const sql = `
    SELECT r.id, r.quiz_id, q.title AS quiz_title, r.score, r.attempted_at
    FROM results r
    JOIN quizzes q ON r.quiz_id = q.id
    WHERE r.user_id = ?
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).json({ message: "DB error", error: err });

    res.json({ results });
  });
};

// ==========================
// GET QUIZ RESULTS (ADMIN)
// ==========================
const getQuizResults = (req, res) => {
  const quizId = req.params.quizId;

  const sql = `
    SELECT r.id, r.user_id, u.name AS user_name, r.score, r.attempted_at
    FROM results r
    JOIN users u ON r.user_id = u.id
    WHERE r.quiz_id = ?
  `;

  db.query(sql, [quizId], (err, results) => {
    if (err) return res.status(500).json({ message: "DB error", error: err });

    res.json({ results });
  });
};

module.exports = { submitResult, getUserResults, getQuizResults };
