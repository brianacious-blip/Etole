const express = require('express');
const db = require('../database/init');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// Get creative innovations (public)
router.get('/innovations', (req, res) => {
  const sql = `SELECT * FROM creative_innovations WHERE featured = 1 ORDER BY sort_order`;
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Get all innovations (public)
router.get('/innovations/all', (req, res) => {
  db.all('SELECT * FROM creative_innovations ORDER BY sort_order', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Get single innovation by slug (public)
router.get('/innovations/:slug', (req, res) => {
  const { slug } = req.params;
  db.get('SELECT * FROM creative_innovations WHERE slug = ?', [slug], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Innovation not found' });
    }
    res.json(row);
  });
});

// Get behind the scenes for an innovation (public)
router.get('/innovations/:slug/behind-scenes', (req, res) => {
  const { slug } = req.params;
  const sql = `
    SELECT bs.* FROM behind_scenes bs 
    JOIN creative_innovations ci ON bs.innovation_id = ci.id 
    WHERE ci.slug = ? 
    ORDER BY bs.sort_order
  `;
  db.all(sql, [slug], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Admin: Get all innovations
router.get('/admin/innovations', authenticateToken, (req, res) => {
  db.all('SELECT * FROM creative_innovations ORDER BY sort_order', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Admin: Create innovation
router.post('/admin/innovations', authenticateToken, (req, res) => {
  const { name, slug, tagline, description, content, cover_image, cover_video, links, featured, sort_order, seo_title, seo_description } = req.body;

  db.run(
    `INSERT INTO creative_innovations (name, slug, tagline, description, content, cover_image, cover_video, links, featured, sort_order, seo_title, seo_description) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, slug, tagline, description, content, cover_image, cover_video, links, featured ? 1 : 0, sort_order || 0, seo_title, seo_description],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create innovation' });
      }
      res.json({ id: this.lastID, message: 'Innovation created successfully' });
    }
  );
});

// Admin: Update innovation
router.put('/admin/innovations/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { name, slug, tagline, description, content, cover_image, cover_video, links, featured, sort_order, seo_title, seo_description } = req.body;

  db.run(
    `UPDATE creative_innovations 
     SET name = ?, slug = ?, tagline = ?, description = ?, content = ?, cover_image = ?, cover_video = ?, links = ?, featured = ?, sort_order = ?, seo_title = ?, seo_description = ? 
     WHERE id = ?`,
    [name, slug, tagline, description, content, cover_image, cover_video, links, featured ? 1 : 0, sort_order || 0, seo_title, seo_description, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update innovation' });
      }
      res.json({ message: 'Innovation updated successfully' });
    }
  );
});

// Admin: Delete innovation
router.delete('/admin/innovations/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM creative_innovations WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete innovation' });
    }
    res.json({ message: 'Innovation deleted successfully' });
  });
});

// Admin: Add behind the scene media
router.post('/admin/behind-scenes', authenticateToken, (req, res) => {
  const { title, description, media_type, media_url, thumbnail_url, innovation_id, sort_order } = req.body;

  db.run(
    'INSERT INTO behind_scenes (title, description, media_type, media_url, thumbnail_url, innovation_id, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [title, description, media_type, media_url, thumbnail_url, innovation_id, sort_order || 0],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to add media' });
      }
      res.json({ id: this.lastID, message: 'Media added successfully' });
    }
  );
});

// Admin: Delete behind the scene media
router.delete('/admin/behind-scenes/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM behind_scenes WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete media' });
    }
    res.json({ message: 'Media deleted successfully' });
  });
});

module.exports = router;
