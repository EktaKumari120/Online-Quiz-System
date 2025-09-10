import express from 'express';
import db from '../database.js';
import { authenticateToken, requireRole } from '../auth.js';

const router = express.Router();

// Get all questions (for students taking quiz)
router.get('/', authenticateToken, (req, res) => {
  db.all('SELECT id, question_text, option_a, option_b, option_c, option_d FROM questions', (err, questions) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(questions);
  });
});

// Get all questions with correct answers (admin only)
router.get('/admin', authenticateToken, requireRole('Admin'), (req, res) => {
  db.all('SELECT * FROM questions ORDER BY created_at DESC', (err, questions) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(questions);
  });
});

// Create new question (admin only)
router.post('/', authenticateToken, requireRole('Admin'), (req, res) => {
  const { question_text, option_a, option_b, option_c, option_d, correct_answer } = req.body;

  if (!question_text || !option_a || !option_b || !option_c || !option_d || !correct_answer) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (!['A', 'B', 'C', 'D'].includes(correct_answer)) {
    return res.status(400).json({ error: 'Correct answer must be A, B, C, or D' });
  }

  db.run(
    `INSERT INTO questions (question_text, option_a, option_b, option_c, option_d, correct_answer, created_by) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [question_text, option_a, option_b, option_c, option_d, correct_answer, req.user.id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create question' });
      }
      
      res.status(201).json({ 
        id: this.lastID,
        message: 'Question created successfully'
      });
    }
  );
});

// Update question (admin only)
router.put('/:id', authenticateToken, requireRole('Admin'), (req, res) => {
  const { id } = req.params;
  const { question_text, option_a, option_b, option_c, option_d, correct_answer } = req.body;

  if (!question_text || !option_a || !option_b || !option_c || !option_d || !correct_answer) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (!['A', 'B', 'C', 'D'].includes(correct_answer)) {
    return res.status(400).json({ error: 'Correct answer must be A, B, C, or D' });
  }

  db.run(
    `UPDATE questions SET question_text = ?, option_a = ?, option_b = ?, option_c = ?, option_d = ?, correct_answer = ?
     WHERE id = ?`,
    [question_text, option_a, option_b, option_c, option_d, correct_answer, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update question' });
      }
      
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Question not found' });
      }
      
      res.json({ message: 'Question updated successfully' });
    }
  );
});

// Delete question (admin only)
router.delete('/:id', authenticateToken, requireRole('Admin'), (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM questions WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete question' });
    }
    
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Question not found' });
    }
    
    res.json({ message: 'Question deleted successfully' });
  });
});

export default router;