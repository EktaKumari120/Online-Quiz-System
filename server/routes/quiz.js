import express from 'express';
import db from '../database.js';
import { authenticateToken, requireRole } from '../auth.js';

const router = express.Router();

// Submit quiz answers (students only)
router.post('/submit', authenticateToken, requireRole('Student'), (req, res) => {
  const { answers } = req.body;

  if (!answers || typeof answers !== 'object') {
    return res.status(400).json({ error: 'Answers are required' });
  }

  // Get all questions with correct answers
  db.all('SELECT id, correct_answer FROM questions', (err, questions) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (questions.length === 0) {
      return res.status(400).json({ error: 'No questions available' });
    }

    // Calculate score
    let score = 0;
    const totalQuestions = questions.length;
    const results = {};

    questions.forEach(question => {
      const userAnswer = answers[question.id];
      const isCorrect = userAnswer === question.correct_answer;
      if (isCorrect) score++;
      
      results[question.id] = {
        userAnswer,
        correctAnswer: question.correct_answer,
        isCorrect
      };
    });

    // Store result in database
    db.run(
      'INSERT INTO quiz_results (student_id, score, total_questions, answers) VALUES (?, ?, ?, ?)',
      [req.user.id, score, totalQuestions, JSON.stringify(answers)],
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Failed to save quiz result' });
        }

        res.json({
          score,
          totalQuestions,
          percentage: Math.round((score / totalQuestions) * 100),
          results,
          message: `You scored ${score} out of ${totalQuestions} questions correctly!`
        });
      }
    );
  });
});

// Get quiz history (students only)
router.get('/history', authenticateToken, requireRole('Student'), (req, res) => {
  db.all(
    'SELECT score, total_questions, completed_at FROM quiz_results WHERE student_id = ? ORDER BY completed_at DESC',
    [req.user.id],
    (err, results) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(results);
    }
  );
});

export default router;