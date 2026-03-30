const express = require('express');
const db = require('../database/init');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// Submit contact message (public)
router.post('/messages', (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Required fields are missing' });
  }

  db.run(
    `INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)`,
    [name, email, subject, message],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to send message' });
      }
      res.json({ id: this.lastID, message: 'Message sent successfully' });
    }
  );
});

// Admin: Get all messages
router.get('/admin/messages', authenticateToken, (req, res) => {
  db.all('SELECT * FROM messages ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Admin: Mark message as read
router.put('/admin/messages/:id/read', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('UPDATE messages SET read = 1 WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to mark as read' });
    }
    res.json({ message: 'Message marked as read' });
  });
});

// Admin: Mark message as replied
router.put('/admin/messages/:id/reply', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('UPDATE messages SET replied = 1, read = 1 WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to mark as replied' });
    }
    res.json({ message: 'Message marked as replied' });
  });
});

// Admin: Delete message
router.delete('/admin/messages/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM messages WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete message' });
    }
    res.json({ message: 'Message deleted' });
  });
});

module.exports = router;
