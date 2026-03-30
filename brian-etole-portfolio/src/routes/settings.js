const express = require('express');
const db = require('../database/init');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// Get all site settings
router.get('/settings', (req, res) => {
  db.all('SELECT * FROM site_settings', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    const settings = {};
    rows.forEach(row => {
      settings[row.setting_key] = row.setting_value;
    });
    res.json(settings);
  });
});

// Update site setting
router.put('/settings/:key', authenticateToken, (req, res) => {
  const { key } = req.params;
  const { value } = req.body;

  db.run(
    'INSERT OR REPLACE INTO site_settings (setting_key, setting_value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)',
    [key, value],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update setting' });
      }
      res.json({ message: 'Setting updated successfully', key, value });
    }
  );
});

// Get social links
router.get('/social-links', (req, res) => {
  db.all('SELECT * FROM social_links ORDER BY sort_order', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Add social link
router.post('/social-links', authenticateToken, (req, res) => {
  const { platform, url, icon } = req.body;
  
  db.run(
    'INSERT INTO social_links (platform, url, icon) VALUES (?, ?, ?)',
    [platform, url, icon],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to add social link' });
      }
      res.json({ id: this.lastID, platform, url, icon });
    }
  );
});

// Update social link
router.put('/social-links/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { platform, url, icon, sort_order } = req.body;

  db.run(
    'UPDATE social_links SET platform = ?, url = ?, icon = ?, sort_order = ? WHERE id = ?',
    [platform, url, icon, sort_order, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update social link' });
      }
      res.json({ message: 'Social link updated' });
    }
  );
});

// Delete social link
router.delete('/social-links/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM social_links WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete social link' });
    }
    res.json({ message: 'Social link deleted' });
  });
});

module.exports = router;
