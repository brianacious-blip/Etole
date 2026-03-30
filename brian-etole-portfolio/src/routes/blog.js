const express = require('express');
const db = require('../database/init');
const authenticateToken = require('../middleware/auth');

const router = express.Router();

// Get published blog posts (public)
router.get('/posts', (req, res) => {
  const sql = `SELECT * FROM blog_posts WHERE published = 1 ORDER BY created_at DESC`;
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Get single post by slug (public)
router.get('/posts/:slug', (req, res) => {
  const { slug } = req.params;
  const sql = `SELECT * FROM blog_posts WHERE slug = ?`;
  db.get(sql, [slug], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Post not found' });
    }
    // Increment views
    db.run('UPDATE blog_posts SET views = views + 1 WHERE id = ?', [row.id]);
    res.json(row);
  });
});

// Get comments for a post (public)
router.get('/posts/:slug/comments', (req, res) => {
  const { slug } = req.params;
  const sql = `
    SELECT c.* FROM blog_comments c 
    JOIN blog_posts p ON c.post_id = p.id 
    WHERE p.slug = ? AND c.approved = 1 
    ORDER BY c.created_at DESC
  `;
  db.all(sql, [slug], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Add comment to a post (public)
router.post('/posts/:slug/comments', (req, res) => {
  const { slug } = req.params;
  const { author_name, author_email, content } = req.body;

  if (!author_name || !author_email || !content) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  db.get('SELECT id FROM blog_posts WHERE slug = ?', [slug], (err, post) => {
    if (err || !post) {
      return res.status(404).json({ error: 'Post not found' });
    }

    db.run(
      'INSERT INTO blog_comments (post_id, author_name, author_email, content) VALUES (?, ?, ?, ?)',
      [post.id, author_name, author_email, content],
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Failed to add comment' });
        }
        res.json({ id: this.lastID, message: 'Comment submitted for moderation' });
      }
    );
  });
});

// Admin: Get all posts
router.get('/admin/posts', authenticateToken, (req, res) => {
  db.all('SELECT * FROM blog_posts ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Admin: Create post
router.post('/admin/posts', authenticateToken, (req, res) => {
  const { title, slug, excerpt, content, cover_image, author_name, published, seo_title, seo_description, seo_image } = req.body;

  db.run(
    `INSERT INTO blog_posts (title, slug, excerpt, content, cover_image, author_name, published, seo_title, seo_description, seo_image) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [title, slug, excerpt, content, cover_image, author_name || 'Brian Etole', published ? 1 : 0, seo_title, seo_description, seo_image],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to create post' });
      }
      res.json({ id: this.lastID, message: 'Post created successfully' });
    }
  );
});

// Admin: Update post
router.put('/admin/posts/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { title, slug, excerpt, content, cover_image, author_name, published, seo_title, seo_description, seo_image } = req.body;

  db.run(
    `UPDATE blog_posts 
     SET title = ?, slug = ?, excerpt = ?, content = ?, cover_image = ?, author_name = ?, published = ?, seo_title = ?, seo_description = ?, seo_image = ?, updated_at = CURRENT_TIMESTAMP 
     WHERE id = ?`,
    [title, slug, excerpt, content, cover_image, author_name, published ? 1 : 0, seo_title, seo_description, seo_image, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to update post' });
      }
      res.json({ message: 'Post updated successfully' });
    }
  );
});

// Admin: Delete post
router.delete('/admin/posts/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM blog_posts WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete post' });
    }
    res.json({ message: 'Post deleted successfully' });
  });
});

// Admin: Get all comments
router.get('/admin/comments', authenticateToken, (req, res) => {
  const sql = `
    SELECT c.*, p.title as post_title 
    FROM blog_comments c 
    JOIN blog_posts p ON c.post_id = p.id 
    ORDER BY c.created_at DESC
  `;
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Admin: Approve comment
router.put('/admin/comments/:id/approve', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('UPDATE blog_comments SET approved = 1 WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to approve comment' });
    }
    res.json({ message: 'Comment approved' });
  });
});

// Admin: Delete comment
router.delete('/admin/comments/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM blog_comments WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Failed to delete comment' });
    }
    res.json({ message: 'Comment deleted' });
  });
});

module.exports = router;
