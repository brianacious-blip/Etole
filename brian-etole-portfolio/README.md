# Brian Etole - Cinematic African Digital Universe Portfolio

A stunning, cinematic portfolio website and CMS built for visual storyteller Brian Etole. This project showcases African narratives through an immersive digital experience with iridescent design elements inspired by African aesthetics.

## 🎬 Features

### Frontend Experience
- **Cinematic Scrollytelling**: 9 immersive scenes that tell Brian's story
- **3D Particle Background**: Interactive Three.js particle system with iridescent colors
- **Custom Cursor**: Elegant magnetic cursor effect
- **GSAP Animations**: Smooth scroll-triggered animations
- **Multi-step Quote Form**: Professional project inquiry system
- **Responsive Design**: Mobile-first approach

### Admin CMS
- **Secure Authentication**: JWT-based admin login
- **Portfolio Management**: Add/edit/delete projects and categories
- **Services Management**: Manage service offerings
- **Blog System**: Full blog with comments moderation
- **Testimonials**: Client testimonials management
- **Newsletter System**: Subscriber management and email campaigns
- **Quote Requests**: View and manage project inquiries
- **Contact Messages**: Inbox for visitor messages
- **Creative Innovations**: Manage Creativ Etole initiatives
- **File Upload**: Image and video upload functionality
- **Site Settings**: Customize site content dynamically

### Technical Stack
- **Backend**: Node.js + Express.js
- **Database**: SQLite (easy deployment, no setup required)
- **Frontend**: Vanilla JavaScript, GSAP, Three.js
- **Styling**: Custom CSS with CSS Variables
- **Authentication**: JWT tokens
- **Security**: Rate limiting, input sanitization

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd brian-etole-portfolio
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment**
Edit `.env` file with your settings:
```env
PORT=3000
ADMIN_EMAIL=brian@aciousmedia.co.ke
ADMIN_PASSWORD=Admin@2025
JWT_SECRET=your-secret-key
```

4. **Start the server**
```bash
npm start
```

5. **Access the application**
- **Website**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin
- **Login**: brian@aciousmedia.co.ke / Admin@2025

## 📁 Project Structure

```
brian-etole-portfolio/
├── public/
│   ├── css/
│   │   └── main.css          # Main stylesheet
│   ├── js/
│   │   ├── app.js            # Main application logic
│   │   ├── cursor.js         # Custom cursor
│   │   ├── three-bg.js       # Three.js background
│   │   └── animations.js     # GSAP animations
│   ├── images/               # Static images
│   └── uploads/              # User uploaded files
├── src/
│   ├── database/
│   │   └── init.js           # Database initialization
│   ├── routes/
│   │   ├── auth.js           # Authentication routes
│   │   ├── portfolio.js      # Portfolio CRUD
│   │   ├── services.js       # Services CRUD
│   │   ├── blog.js           # Blog CRUD
│   │   ├── testimonials.js   # Testimonials CRUD
│   │   ├── quotes.js         # Quote requests
│   │   ├── messages.js       # Contact messages
│   │   ├── newsletter.js     # Newsletter system
│   │   ├── creativ-etole.js  # Creative innovations
│   │   ├── settings.js       # Site settings
│   │   └── upload.js         # File uploads
│   └── middleware/
│       └── auth.js           # JWT authentication
├── views/
│   └── pages/                # Frontend HTML pages
├── admin/
│   └── views/                # Admin panel pages
├── .env                      # Environment variables
├── .gitignore
├── package.json
└── server.js                 # Main server file
```

## 🔐 Default Credentials

- **Email**: brian@aciousmedia.co.ke
- **Password**: Admin@2025

⚠️ **Important**: Change these credentials immediately after first login!

## 🎨 Color Palette

- **Background**: `#0A0A0A` (Deep black)
- **Text**: `#F0EDE8` (Warm white)
- **Gold**: `#C9893A` (African gold)
- **Iridescent Purple**: `#6B5BFF`
- **Iridescent Magenta**: `#9D4EDD`
- **Iridescent Cyan**: `#00B4D8`
- **Iridescent Teal**: `#00F5D4`

## 📱 API Endpoints

### Public APIs
- `GET /api/services/services` - Get all services
- `GET /api/portfolio/projects` - Get all portfolio projects
- `GET /api/blog/posts` - Get published blog posts
- `GET /api/testimonials/testimonials` - Get featured testimonials
- `POST /api/quotes/quotes` - Submit quote request
- `POST /api/messages/messages` - Send contact message
- `POST /api/newsletter/subscribe` - Subscribe to newsletter

### Admin APIs (require authentication)
- `POST /api/auth/login` - Admin login
- `GET /api/portfolio/admin/projects` - Get all projects
- `POST /api/portfolio/admin/projects` - Create project
- `PUT /api/portfolio/admin/projects/:id` - Update project
- `DELETE /api/portfolio/admin/projects/:id` - Delete project
- *(Similar CRUD endpoints for services, blog, testimonials, etc.)*

## 🛡️ Security Features

- JWT token authentication
- Password hashing with bcrypt
- Rate limiting on API routes
- Input validation and sanitization
- CORS protection
- Secure file upload restrictions

## 📝 License

MIT License - Feel free to use this for your own portfolio!

## 👨‍💻 Developer Notes

This project was built to showcase African creative excellence through cutting-edge web technology. The design draws inspiration from:
- African tribal patterns
- Iridescent beetle shells
- Savanna sunsets
- Modern minimalism

## 🤝 Support

For questions or issues, please contact:
- Email: brian@aciousmedia.co.ke
- Website: https://brianetole.com

---

**Built with ❤️ for African storytelling**
