const express = require('express');
const db = require('../database/init');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// Submit quote request (public)
router.post('/quotes', (req, res) => {
  const { full_name, email, phone, organization, service_needed, project_type, budget_range, project_timeline, delivery_format, location, project_description, reference_links, how_found_us } = req.body;

  if (!full_name || !email || !service_needed) {
    return res.status(400).json({ error: 'Required fields are missing' });
  }

  db.run(
    `INSERT INTO quotes (full_name, email, phone, organization, service_needed, project_type, budget_range, project_timeline, delivery_format, location, project_description, reference_links, how_found_us) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [full_name, email, phone, organization, service_needed, project_type, budget_range, project_timeline, delivery_format, location, project_description, reference_links, how_found_us],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to submit quote request' });
      }
      res.json({ id: this.lastID, message: 'Quote request submitted successfully' });
    }
  );
});

// Admin: Get all quotes
router.get('/admin/quotes', authenticateToken, (req, res) => {
  db.all('SELECT * FROM quotes ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Admin: Update quote status
router.put('/admin/quotes/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  db.run('UPDATE quotes SET status = ? WHERE id = ?', [status, id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to update quote' });
    }
    res.json({ message: 'Quote status updated' });
  });
});

// Admin: Delete quote
router.delete('/admin/quotes/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM quotes WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete quote' });
    }
    res.json({ message: 'Quote deleted' });
  });
});

module.exports = router;
