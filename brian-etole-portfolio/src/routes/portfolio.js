const express = require('express');
const db = require('../database/init');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// Get all portfolio projects (public)
router.get('/projects', (req, res) => {
  const sql = `
    SELECT p.*, c.name as category_name 
    FROM portfolio_projects p 
    LEFT JOIN portfolio_categories c ON p.category_id = c.id 
    ORDER BY p.created_at DESC
  `;
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Get featured projects (public)
router.get('/projects/featured', (req, res) => {
  const sql = `
    SELECT p.*, c.name as category_name 
    FROM portfolio_projects p 
    LEFT JOIN portfolio_categories c ON p.category_id = c.id 
    WHERE p.featured = 1
    ORDER BY p.created_at DESC
  `;
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Get single project by slug (public)
router.get('/projects/:slug', (req, res) => {
  const { slug } = req.params;
  const sql = `
    SELECT p.*, c.name as category_name 
    FROM portfolio_projects p 
    LEFT JOIN portfolio_categories c ON p.category_id = c.id 
    WHERE p.slug = ?
  `;
  db.get(sql, [slug], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Project not found' });
    }
    res.json(row);
  });
});

// Get all categories (public)
router.get('/categories', (req, res) => {
  db.all('SELECT * FROM portfolio_categories ORDER BY name', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Admin: Get all projects with categories
router.get('/admin/projects', authenticateToken, (req, res) => {
  const sql = `
    SELECT p.*, c.name as category_name 
    FROM portfolio_projects p 
    LEFT JOIN portfolio_categories c ON p.category_id = c.id 
    ORDER BY p.created_at DESC
  `;
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Admin: Create project
router.post('/admin/projects', authenticateToken, (req, res) => {
  const { title, slug, category_id, description, content, cover_image, video_url, gallery_images, client_name, project_year, featured, seo_title, seo_description, seo_image } = req.body;

  db.run(
    `INSERT INTO portfolio_projects (title, slug, category_id, description, content, cover_image, video_url, gallery_images, client_name, project_year, featured, seo_title, seo_description, seo_image) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [title, slug, category_id, description, content, cover_image, video_url, gallery_images, client_name, project_year, featured ? 1 : 0, seo_title, seo_description, seo_image],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create project' });
      }
      res.json({ id: this.lastID, message: 'Project created successfully' });
    }
  );
});

// Admin: Update project
router.put('/admin/projects/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { title, slug, category_id, description, content, cover_image, video_url, gallery_images, client_name, project_year, featured, seo_title, seo_description, seo_image } = req.body;

  db.run(
    `UPDATE portfolio_projects 
     SET title = ?, slug = ?, category_id = ?, description = ?, content = ?, cover_image = ?, video_url = ?, gallery_images = ?, client_name = ?, project_year = ?, featured = ?, seo_title = ?, seo_description = ?, seo_image = ? 
     WHERE id = ?`,
    [title, slug, category_id, description, content, cover_image, video_url, gallery_images, client_name, project_year, featured ? 1 : 0, seo_title, seo_description, seo_image, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update project' });
      }
      res.json({ message: 'Project updated successfully' });
    }
  );
});

// Admin: Delete project
router.delete('/admin/projects/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM portfolio_projects WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete project' });
    }
    res.json({ message: 'Project deleted successfully' });
  });
});

// Admin: Create category
router.post('/admin/categories', authenticateToken, (req, res) => {
  const { name, slug, description } = req.body;
  db.run('INSERT INTO portfolio_categories (name, slug, description) VALUES (?, ?, ?)', [name, slug, description], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to create category' });
    }
    res.json({ id: this.lastID, message: 'Category created successfully' });
  });
});

// Admin: Delete category
router.delete('/admin/categories/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM portfolio_categories WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete category' });
    }
    res.json({ message: 'Category deleted successfully' });
  });
});

module.exports = router;
