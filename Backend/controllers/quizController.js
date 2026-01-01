const db = require("../config/db");

// ==========================
// ADD NEW QUIZ (Admin)
// ==========================
const addQuiz = (req, res) => {
  const { title, description, timer } = req.body;
  const createdBy = req.user.id; // from JWT

  if (!title || !timer) {
    return res.status(400).json({ message: "Title and timer are required" });
  }

  const sql = `
    INSERT INTO quizzes (title, description, timer, created_by)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [title, description, timer, createdBy], (err, result) => {
    if (err) return res.status(500).json({ message: "DB error", error: err });

    res.status(201).json({
      message: "Quiz added successfully",
      quizId: result.insertId
    });
  });
};

// ==========================
// EDIT QUIZ BY ID (Admin)
// ==========================
const editQuiz = (req, res) => {
  const { id } = req.params;
  const { title, description, timer } = req.body;

  const sql = "UPDATE quizzes SET title=?, description=?, timer=? WHERE id=?";
  db.query(sql, [title, description, timer, id], (err, result) => {
    if (err) return res.status(500).json({ message: "DB error", error: err });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Quiz not found" });

    res.json({ message: `Quiz ${id} edited successfully` });
  });
};

// ==========================
// DELETE QUIZ BY ID (Admin)
// ==========================
const deleteQuiz = (req, res) => {
  const { id } = req.params;

  const sql = "DELETE FROM quizzes WHERE id=?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ message: "DB error", error: err });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Quiz not found" });

    res.json({ message: `Quiz ${id} deleted successfully` });
  });
};

// ==========================
// GET ALL QUIZZES (Public)
// ==========================
const getAllQuizzes = (req, res) => {
  const sql = "SELECT id, title, description, timer FROM quizzes"; // removed created_by for public

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "DB error", error: err });

    res.json({ quizzes: results });
  });
};

module.exports = {
  addQuiz,
  editQuiz,
  deleteQuiz,
  getAllQuizzes
};
