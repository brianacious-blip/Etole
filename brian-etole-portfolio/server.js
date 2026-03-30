const express = require('express');
const path = require('path');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

// Initialize database
require('./src/database/init');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Routes
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/settings', require('./src/routes/settings'));
app.use('/api/portfolio', require('./src/routes/portfolio'));
app.use('/api/services', require('./src/routes/services'));
app.use('/api/blog', require('./src/routes/blog'));
app.use('/api/testimonials', require('./src/routes/testimonials'));
app.use('/api/quotes', require('./src/routes/quotes'));
app.use('/api/messages', require('./src/routes/messages'));
app.use('/api/newsletter', require('./src/routes/newsletter'));
app.use('/api/creativ-etole', require('./src/routes/creativ-etole'));
app.use('/api/upload', require('./src/routes/upload'));

// Serve frontend pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/pages/index.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/pages/about.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/pages/services.html'));
});

app.get('/portfolio', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/pages/portfolio.html'));
});

app.get('/portfolio/:slug', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/pages/project-detail.html'));
});

app.get('/blog', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/pages/blog.html'));
});

app.get('/blog/:slug', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/pages/post-detail.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/pages/contact.html'));
});

app.get('/creativ-etole', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/pages/creativ-etole.html'));
});

app.get('/creativ-etole/:slug', (req, res) => {
  res.sendFile(path.join(__dirname, 'views/pages/innovation-detail.html'));
});

// Admin routes
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin/views/pages/dashboard.html'));
});

app.get('/admin/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin/views/pages/login.html'));
});

app.get('/admin/portfolio', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin/views/pages/admin-portfolio.html'));
});

app.get('/admin/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin/views/pages/admin-services.html'));
});

app.get('/admin/blog', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin/views/pages/admin-blog.html'));
});

app.get('/admin/testimonials', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin/views/pages/admin-testimonials.html'));
});

app.get('/admin/quotes', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin/views/pages/admin-quotes.html'));
});

app.get('/admin/messages', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin/views/pages/admin-messages.html'));
});

app.get('/admin/newsletter', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin/views/pages/admin-newsletter.html'));
});

app.get('/admin/creativ-etole', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin/views/pages/admin-creativ-etole.html'));
});

app.get('/admin/settings', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin/views/pages/admin-settings.html'));
});

// 404 handler
app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'views/pages/404.html'));
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🎬 Brian Etole CMS Server running on http://localhost:${PORT}`);
  console.log(`📁 Admin panel: http://localhost:${PORT}/admin`);
  console.log(`🔐 Default login: brian@aciousmedia.co.ke / Admin@2025\n`);
});

module.exports = app;
