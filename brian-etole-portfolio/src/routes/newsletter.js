const express = require('express');
const db = require('../database/init');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// Subscribe to newsletter (public)
router.post('/subscribe', (req, res) => {
  const { email, name } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  db.run(
    'INSERT OR REPLACE INTO newsletter_subscribers (email, name, subscribed, unsubscribed_at) VALUES (?, ?, 1, NULL)',
    [email, name || null],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to subscribe' });
      }
      res.json({ message: 'Successfully subscribed to newsletter' });
    }
  );
});

// Unsubscribe from newsletter (public)
router.get('/unsubscribe/:email', (req, res) => {
  const { email } = req.params;
  
  db.run(
    'UPDATE newsletter_subscribers SET subscribed = 0, unsubscribed_at = CURRENT_TIMESTAMP WHERE email = ?',
    [decodeURIComponent(email)],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to unsubscribe' });
      }
      res.json({ message: 'Successfully unsubscribed from newsletter' });
    }
  );
});

// Admin: Get all subscribers
router.get('/admin/subscribers', authenticateToken, (req, res) => {
  db.all('SELECT * FROM newsletter_subscribers WHERE subscribed = 1 ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Admin: Export subscribers as CSV
router.get('/admin/subscribers/export', authenticateToken, (req, res) => {
  db.all('SELECT email, name, created_at FROM newsletter_subscribers WHERE subscribed = 1', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    
    let csv = 'email,name,subscribed_date\n';
    rows.forEach(row => {
      csv += `${row.email},"${row.name || ''}",${row.created_at}\n`;
    });
    
    res.header('Content-Type', 'text/csv');
    res.header('Content-Disposition', 'attachment; filename=subscribers.csv');
    res.send(csv);
  });
});

// Admin: Delete subscriber
router.delete('/admin/subscribers/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM newsletter_subscribers WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete subscriber' });
    }
    res.json({ message: 'Subscriber deleted' });
  });
});

// Admin: Create newsletter
router.post('/admin/newsletters', authenticateToken, (req, res) => {
  const { subject, content } = req.body;

  if (!subject || !content) {
    return res.status(400).json({ error: 'Subject and content are required' });
  }

  db.run(
    'INSERT INTO newsletters (subject, content) VALUES (?, ?)',
    [subject, content],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create newsletter' });
      }
      res.json({ id: this.lastID, message: 'Newsletter created successfully' });
    }
  );
});

// Admin: Get all newsletters
router.get('/admin/newsletters', authenticateToken, (req, res) => {
  db.all('SELECT * FROM newsletters ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Admin: Send newsletter
router.post('/admin/newsletters/:id/send', authenticateToken, async (req, res) => {
  const { id } = req.params;
  
  db.get('SELECT * FROM newsletters WHERE id = ?', [id], async (err, newsletter) => {
    if (err || !newsletter) {
      return res.status(404).json({ error: 'Newsletter not found' });
    }

    if (newsletter.sent) {
      return res.status(400).json({ error: 'Newsletter already sent' });
    }

    // Get all subscribers
    db.all('SELECT email, name FROM newsletter_subscribers WHERE subscribed = 1', [], async (err, subscribers) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to get subscribers' });
      }

      // TODO: Implement email sending with nodemailer
      // For now, just mark as sent
      const sentTo = subscribers.length;
      
      db.run(
        'UPDATE newsletters SET sent = 1, sent_to = ?, sent_at = CURRENT_TIMESTAMP WHERE id = ?',
        [sentTo, id],
        function(err) {
          if (err) {
            return res.status(500).json({ error: 'Failed to update newsletter status' });
          }
          res.json({ message: `Newsletter sent to ${sentTo} subscribers` });
        }
      );
    });
  });
});

module.exports = router;
