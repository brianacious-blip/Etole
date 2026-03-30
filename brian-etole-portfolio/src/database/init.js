const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const path = require('path');

const DB_PATH = process.env.DATABASE_PATH || './database.sqlite';

const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initializeDatabase();
  }
});

function initializeDatabase() {
  // Enable foreign keys
  db.run('PRAGMA foreign_keys = ON');

  // Create Admin table
  db.run(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Site Settings table
  db.run(`
    CREATE TABLE IF NOT EXISTS site_settings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      setting_key TEXT UNIQUE NOT NULL,
      setting_value TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Portfolio Categories table
  db.run(`
    CREATE TABLE IF NOT EXISTS portfolio_categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Portfolio Projects table
  db.run(`
    CREATE TABLE IF NOT EXISTS portfolio_projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_id INTEGER,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT,
      content TEXT,
      cover_image TEXT,
      video_url TEXT,
      gallery_images TEXT,
      client_name TEXT,
      project_year INTEGER,
      featured BOOLEAN DEFAULT 0,
      seo_title TEXT,
      seo_description TEXT,
      seo_image TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES portfolio_categories(id)
    )
  `);

  // Create Services Categories table
  db.run(`
    CREATE TABLE IF NOT EXISTS services_categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      icon TEXT,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Services table
  db.run(`
    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_id INTEGER,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT,
      short_description TEXT,
      icon TEXT,
      image TEXT,
      price_range TEXT,
      featured BOOLEAN DEFAULT 0,
      sort_order INTEGER DEFAULT 0,
      seo_title TEXT,
      seo_description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES services_categories(id)
    )
  `);

  // Create Blog Posts table
  db.run(`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      excerpt TEXT,
      content TEXT,
      cover_image TEXT,
      author_name TEXT,
      published BOOLEAN DEFAULT 0,
      views INTEGER DEFAULT 0,
      seo_title TEXT,
      seo_description TEXT,
      seo_image TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Blog Comments table
  db.run(`
    CREATE TABLE IF NOT EXISTS blog_comments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      post_id INTEGER NOT NULL,
      author_name TEXT NOT NULL,
      author_email TEXT NOT NULL,
      content TEXT NOT NULL,
      approved BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (post_id) REFERENCES blog_posts(id)
    )
  `);

  // Create Testimonials table
  db.run(`
    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_name TEXT NOT NULL,
      client_title TEXT,
      client_company TEXT,
      client_image TEXT,
      quote TEXT NOT NULL,
      project_type TEXT,
      featured BOOLEAN DEFAULT 0,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Quotes table
  db.run(`
    CREATE TABLE IF NOT EXISTS quotes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      organization TEXT,
      service_needed TEXT,
      project_type TEXT,
      budget_range TEXT,
      project_timeline TEXT,
      delivery_format TEXT,
      location TEXT,
      project_description TEXT,
      reference_links TEXT,
      how_found_us TEXT,
      status TEXT DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Messages table
  db.run(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT,
      message TEXT NOT NULL,
      read BOOLEAN DEFAULT 0,
      replied BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Newsletter Subscribers table
  db.run(`
    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      name TEXT,
      subscribed BOOLEAN DEFAULT 1,
      unsubscribed_at DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Newsletters table
  db.run(`
    CREATE TABLE IF NOT EXISTS newsletters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject TEXT NOT NULL,
      content TEXT NOT NULL,
      sent_to INTEGER DEFAULT 0,
      sent BOOLEAN DEFAULT 0,
      sent_at DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Creative Innovations table (for Creativ Etole)
  db.run(`
    CREATE TABLE IF NOT EXISTS creative_innovations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      tagline TEXT,
      description TEXT,
      content TEXT,
      cover_image TEXT,
      cover_video TEXT,
      links TEXT,
      featured BOOLEAN DEFAULT 0,
      sort_order INTEGER DEFAULT 0,
      seo_title TEXT,
      seo_description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Behind The Scenes table
  db.run(`
    CREATE TABLE IF NOT EXISTS behind_scenes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      media_type TEXT DEFAULT 'image',
      media_url TEXT NOT NULL,
      thumbnail_url TEXT,
      innovation_id INTEGER,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (innovation_id) REFERENCES creative_innovations(id)
    )
  `);

  // Create Awards table
  db.run(`
    CREATE TABLE IF NOT EXISTS awards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      organization TEXT,
      year INTEGER,
      description TEXT,
      image TEXT,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Gallery table
  db.run(`
    CREATE TABLE IF NOT EXISTS gallery (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      image_url TEXT NOT NULL,
      category TEXT,
      featured BOOLEAN DEFAULT 0,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create Social Links table
  db.run(`
    CREATE TABLE IF NOT EXISTS social_links (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      platform TEXT NOT NULL,
      url TEXT NOT NULL,
      icon TEXT,
      sort_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Seed default data
  seedDefaultData();
}

function seedDefaultData() {
  // Check if admin exists
  db.get('SELECT * FROM admins WHERE email = ?', [process.env.ADMIN_EMAIL], (err, row) => {
    if (!row) {
      const hashedPassword = bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'Admin@2025', 10);
      db.run(
        'INSERT INTO admins (email, password) VALUES (?, ?)',
        [process.env.ADMIN_EMAIL || 'brian@aciousmedia.co.ke', hashedPassword]
      );
      console.log('Default admin account created');
    }
  });

  // Seed default services categories
  const serviceCategories = [
    { name: 'Filmmaking', slug: 'filmmaking', icon: 'film' },
    { name: 'Photography', slug: 'photography', icon: 'camera' },
    { name: 'Post Production', slug: 'post-production', icon: 'edit' },
    { name: 'Creative Consulting', slug: 'creative-consulting', icon: 'lightbulb' }
  ];

  serviceCategories.forEach(cat => {
    db.run(
      'INSERT OR IGNORE INTO services_categories (name, slug, icon) VALUES (?, ?, ?)',
      [cat.name, cat.slug, cat.icon]
    );
  });

  // Seed default services
  const services = [
    { title: 'Documentary Film', slug: 'documentary-film', category: 'filmmaking', description: 'Compelling documentary storytelling that captures authentic African narratives.' },
    { title: 'Corporate Film', slug: 'corporate-film', category: 'filmmaking', description: 'Professional corporate videos that communicate your brand story effectively.' },
    { title: 'Cultural Story Film', slug: 'cultural-story-film', category: 'filmmaking', description: 'Celebrating African heritage through immersive visual storytelling.' },
    { title: 'Event Coverage', slug: 'event-coverage', category: 'photography', description: 'Comprehensive photography and videography for your special events.' },
    { title: 'Music Video', slug: 'music-video', category: 'filmmaking', description: 'Creative music videos that amplify your artistic vision.' },
    { title: 'Photo Editing', slug: 'photo-editing', category: 'post-production', description: 'Professional photo retouching and color grading services.' },
    { title: 'Video Editing', slug: 'video-editing', category: 'post-production', description: 'Expert video editing with cinematic storytelling techniques.' },
    { title: 'Creative Consulting', slug: 'creative-consulting', category: 'creative-consulting', description: 'Strategic creative direction for brands and projects.' }
  ];

  services.forEach((service, index) => {
    db.get('SELECT id FROM services_categories WHERE slug = ?', [service.category], (err, cat) => {
      if (cat) {
        db.run(
          'INSERT OR IGNORE INTO services (title, slug, category_id, description, sort_order) VALUES (?, ?, ?, ?, ?)',
          [service.title, service.slug, cat.id, service.description, index]
        );
      }
    });
  });

  // Seed default portfolio categories
  const portfolioCategories = [
    { name: 'Documentary', slug: 'documentary', description: 'Documentary films and series' },
    { name: 'Commercial', slug: 'commercial', description: 'Commercial and advertising work' },
    { name: 'Music Videos', slug: 'music-videos', description: 'Music video productions' },
    { name: 'Photography', slug: 'photography', description: 'Photography projects' },
    { name: 'Cultural', slug: 'cultural', description: 'Cultural and heritage stories' }
  ];

  portfolioCategories.forEach(cat => {
    db.run(
      'INSERT OR IGNORE INTO portfolio_categories (name, slug, description) VALUES (?, ?, ?)',
      [cat.name, cat.slug, cat.description]
    );
  });

  // Seed default portfolio projects
  const projects = [
    {
      title: 'Voices of the Savannah',
      slug: 'voices-of-the-savannah',
      category: 'documentary',
      description: 'A documentary exploring the lives of Maasai warriors preserving their cultural heritage.',
      content: 'An immersive journey into the heart of Maasai culture...',
      client: 'National Geographic',
      year: 2024
    },
    {
      title: 'Nairobi Nights',
      slug: 'nairobi-nights',
      category: 'music-videos',
      description: 'Music video showcasing the vibrant nightlife and music scene of Nairobi.',
      content: 'A visual celebration of Nairobi\'s urban culture...',
      client: 'Sauti Sol',
      year: 2024
    },
    {
      title: 'Heritage Reimagined',
      slug: 'heritage-reimagined',
      category: 'cultural',
      description: 'A photographic exploration of traditional African patterns in modern design.',
      content: 'Bridging ancient aesthetics with contemporary creativity...',
      client: 'Kenya Cultural Centre',
      year: 2023
    }
  ];

  projects.forEach((project, index) => {
    db.get('SELECT id FROM portfolio_categories WHERE slug = ?', [project.category], (err, cat) => {
      if (cat) {
        db.run(
          'INSERT OR IGNORE INTO portfolio_projects (title, slug, category_id, description, content, client_name, project_year, featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          [project.title, project.slug, cat.id, project.description, project.content, project.client, project.year, index === 0 ? 1 : 0]
        );
      }
    });
  });

  // Seed default blog posts
  const blogPosts = [
    {
      title: 'The Art of Visual Storytelling in Africa',
      slug: 'art-of-visual-storytelling-africa',
      excerpt: 'Exploring how African filmmakers are reshaping global narratives through authentic storytelling.',
      content: '<p>Africa has always been a continent of stories...</p>',
      author: 'Brian Etole',
      published: 1
    },
    {
      title: 'Behind the Lens: My Photography Journey',
      slug: 'behind-lens-photography-journey',
      excerpt: 'A personal reflection on capturing the essence of African life through photography.',
      content: '<p>Every photograph tells a story...</p>',
      author: 'Brian Etole',
      published: 1
    },
    {
      title: 'Creativ Etole: Building an African Creative Universe',
      slug: 'creativ-etole-building-african-creative-universe',
      excerpt: 'Introducing my new initiative to empower African creatives and showcase our stories.',
      content: '<p>Creativ Etole is more than a brand...</p>',
      author: 'Brian Etole',
      published: 1
    }
  ];

  blogPosts.forEach(post => {
    db.run(
      'INSERT OR IGNORE INTO blog_posts (title, slug, excerpt, content, author_name, published) VALUES (?, ?, ?, ?, ?, ?)',
      [post.title, post.slug, post.excerpt, post.content, post.author, post.published ? 1 : 0]
    );
  });

  // Seed default testimonials
  const testimonials = [
    { client_name: 'Sarah Johnson', client_title: 'CEO', client_company: 'Tech Innovations Kenya', quote: 'Brian\'s ability to capture our brand story was exceptional. The documentary exceeded all expectations.', project_type: 'Corporate Film' },
    { client_name: 'David Ochieng', client_title: 'Director', client_company: 'Maasai Heritage Foundation', quote: 'A true artist who understands African culture deeply. His work brought our story to life beautifully.', project_type: 'Documentary' },
    { client_name: 'Amina Hassan', client_title: 'Creative Director', client_company: 'Nairobi Fashion Week', quote: 'The photography and videography were stunning. Brian captured the energy and elegance perfectly.', project_type: 'Event Coverage' }
  ];

  testimonials.forEach((test, index) => {
    db.run(
      'INSERT INTO testimonials (client_name, client_title, client_company, quote, project_type, featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [test.client_name, test.client_title, test.client_company, test.quote, test.project_type, index < 2 ? 1 : 0, index]
    );
  });

  // Seed default creative innovation (African Tribal Talks)
  db.run(
    'INSERT OR IGNORE INTO creative_innovations (name, slug, tagline, description, content, featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)',
    ['African Tribal Talks', 'african-tribal-talks', 'Amplifying Indigenous Voices', 'A podcast series celebrating African tribal cultures, traditions, and wisdom keepers.', '<p>African Tribal Talks is a groundbreaking podcast series that brings together elders, storytellers, and culture bearers from across the African continent...</p>', 1, 0]
  );

  // Seed default social links
  const socialLinks = [
    { platform: 'Instagram', url: '#', icon: 'instagram' },
    { platform: 'YouTube', url: '#', icon: 'youtube' },
    { platform: 'LinkedIn', url: '#', icon: 'linkedin' },
    { platform: 'Twitter', url: '#', icon: 'twitter' }
  ];

  socialLinks.forEach((link, index) => {
    db.run(
      'INSERT OR IGNORE INTO social_links (platform, url, icon, sort_order) VALUES (?, ?, ?, ?)',
      [link.platform, link.url, link.icon, index]
    );
  });

  // Seed default site settings
  const settings = [
    { key: 'site_title', value: 'Brian Etole | Visual Storyteller' },
    { key: 'site_tagline', value: 'Telling Africa\'s Stories, One Frame at a Time' },
    { key: 'hero_heading', value: 'Telling Africa\'s Stories' },
    { key: 'hero_subheading', value: 'One Frame at a Time' },
    { key: 'bio_text', value: 'Based in Nairobi, I am a visual storyteller, filmmaker, photographer, and creative entrepreneur dedicated to capturing and sharing authentic African narratives.' },
    { key: 'contact_email', value: 'brian@aciousmedia.co.ke' },
    { key: 'contact_phone', value: '+254 700 000 000' },
    { key: 'location', value: 'Nairobi, Kenya' },
    { key: 'signature_image', value: '' },
    { key: 'sound_enabled', value: 'false' }
  ];

  settings.forEach(setting => {
    db.run(
      'INSERT OR IGNORE INTO site_settings (setting_key, setting_value) VALUES (?, ?)',
      [setting.key, setting.value]
    );
  });

  console.log('Default data seeded successfully');
}

module.exports = db;
