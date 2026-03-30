const express = require('express');
const db = require('../database/init');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// Get testimonials (public)
router.get('/testimonials', (req, res) => {
  const sql = `SELECT * FROM testimonials WHERE featured = 1 ORDER BY sort_order`;
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Get all testimonials (public)
router.get('/testimonials/all', (req, res) => {
  db.all('SELECT * FROM testimonials ORDER BY sort_order', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Admin: Get all testimonials
router.get('/admin/testimonials', authenticateToken, (req, res) => {
  db.all('SELECT * FROM testimonials ORDER BY sort_order', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Admin: Create testimonial
router.post('/admin/testimonials', authenticateToken, (req, res) => {
  const { client_name, client_title, client_company, client_image, quote, project_type, featured, sort_order } = req.body;

  db.run(
    `INSERT INTO testimonials (client_name, client_title, client_company, client_image, quote, project_type, featured, sort_order) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [client_name, client_title, client_company, client_image, quote, project_type, featured ? 1 : 0, sort_order || 0],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create testimonial' });
      }
      res.json({ id: this.lastID, message: 'Testimonial created successfully' });
    }
  );
});

// Admin: Update testimonial
router.put('/admin/testimonials/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { client_name, client_title, client_company, client_image, quote, project_type, featured, sort_order } = req.body;

  db.run(
    `UPDATE testimonials 
     SET client_name = ?, client_title = ?, client_company = ?, client_image = ?, quote = ?, project_type = ?, featured = ?, sort_order = ? 
     WHERE id = ?`,
    [client_name, client_title, client_company, client_image, quote, project_type, featured ? 1 : 0, sort_order || 0, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update testimonial' });
      }
      res.json({ message: 'Testimonial updated successfully' });
    }
  );
});

// Admin: Delete testimonial
router.delete('/admin/testimonials/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM testimonials WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete testimonial' });
    }
    res.json({ message: 'Testimonial deleted successfully' });
  });
});

module.exports = router;
