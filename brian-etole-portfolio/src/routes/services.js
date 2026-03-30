const express = require('express');
const db = require('../database/init');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// Get all services (public)
router.get('/services', (req, res) => {
  const sql = `
    SELECT s.*, c.name as category_name 
    FROM services s 
    LEFT JOIN services_categories c ON s.category_id = c.id 
    ORDER BY s.sort_order
  `;
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Get service categories (public)
router.get('/categories', (req, res) => {
  db.all('SELECT * FROM services_categories ORDER BY sort_order', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Get single service by slug (public)
router.get('/services/:slug', (req, res) => {
  const { slug } = req.params;
  const sql = `
    SELECT s.*, c.name as category_name 
    FROM services s 
    LEFT JOIN services_categories c ON s.category_id = c.id 
    WHERE s.slug = ?
  `;
  db.get(sql, [slug], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Service not found' });
    }
    res.json(row);
  });
});

// Admin: Get all services
router.get('/admin/services', authenticateToken, (req, res) => {
  const sql = `
    SELECT s.*, c.name as category_name 
    FROM services s 
    LEFT JOIN services_categories c ON s.category_id = c.id 
    ORDER BY s.sort_order
  `;
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Admin: Create service
router.post('/admin/services', authenticateToken, (req, res) => {
  const { title, slug, category_id, description, short_description, icon, image, price_range, featured, sort_order, seo_title, seo_description } = req.body;

  db.run(
    `INSERT INTO services (title, slug, category_id, description, short_description, icon, image, price_range, featured, sort_order, seo_title, seo_description) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [title, slug, category_id, description, short_description, icon, image, price_range, featured ? 1 : 0, sort_order || 0, seo_title, seo_description],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create service' });
      }
      res.json({ id: this.lastID, message: 'Service created successfully' });
    }
  );
});

// Admin: Update service
router.put('/admin/services/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { title, slug, category_id, description, short_description, icon, image, price_range, featured, sort_order, seo_title, seo_description } = req.body;

  db.run(
    `UPDATE services 
     SET title = ?, slug = ?, category_id = ?, description = ?, short_description = ?, icon = ?, image = ?, price_range = ?, featured = ?, sort_order = ?, seo_title = ?, seo_description = ? 
     WHERE id = ?`,
    [title, slug, category_id, description, short_description, icon, image, price_range, featured ? 1 : 0, sort_order || 0, seo_title, seo_description, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update service' });
      }
      res.json({ message: 'Service updated successfully' });
    }
  );
});

// Admin: Delete service
router.delete('/admin/services/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM services WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete service' });
    }
    res.json({ message: 'Service deleted successfully' });
  });
});

// Admin: Create category
router.post('/admin/categories', authenticateToken, (req, res) => {
  const { name, slug, icon, sort_order } = req.body;
  db.run('INSERT INTO services_categories (name, slug, icon, sort_order) VALUES (?, ?, ?, ?)', [name, slug, icon, sort_order || 0], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to create category' });
    }
    res.json({ id: this.lastID, message: 'Category created successfully' });
  });
});

// Admin: Update category
router.put('/admin/categories/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { name, slug, icon, sort_order } = req.body;
  db.run('UPDATE services_categories SET name = ?, slug = ?, icon = ?, sort_order = ? WHERE id = ?', [name, slug, icon, sort_order, id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to update category' });
    }
    res.json({ message: 'Category updated successfully' });
  });
});

// Admin: Delete category
router.delete('/admin/categories/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM services_categories WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete category' });
    }
    res.json({ message: 'Category deleted successfully' });
  });
});

module.exports = router;
