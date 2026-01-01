const db = require('../config/db');

// GET all questions
const getAllQuestions = (req, res) => {
  const sql = 'SELECT * FROM questions';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    res.json(results);
  });
};

// ADD a question
const addQuestion = (req, res) => {
  const { quizId, question, option1, option2, option3, option4, correct_option } = req.body;
  if (!quizId || !question || !option1 || !option2 || !option3 || !option4 || !correct_option) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const sql = `
    INSERT INTO questions
    (quiz_id, question, option1, option2, option3, option4, correct_option)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [quizId, question, option1, option2, option3, option4, correct_option], (err, result) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    res.status(201).json({ message: 'Question added successfully', questionId: result.insertId });
  });
};

// UPDATE a question
const updateQuestion = (req, res) => {
  const id = req.params.id;
  const { question, option1, option2, option3, option4, correct_option } = req.body;

  const sql = `
    UPDATE questions
    SET question=?, option1=?, option2=?, option3=?, option4=?, correct_option=?
    WHERE id=?
  `;

  db.query(sql, [question, option1, option2, option3, option4, correct_option, id], (err, result) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    res.json({ message: 'Question updated successfully' });
  });
};

// DELETE a question
const deleteQuestion = (req, res) => {
  const id = req.params.id;
  const sql = 'DELETE FROM questions WHERE id=?';
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ message: 'DB error', error: err });
    res.json({ message: 'Question deleted successfully' });
  });
};

module.exports = {
  getAllQuestions,
  addQuestion,
  updateQuestion,
  deleteQuestion
};
