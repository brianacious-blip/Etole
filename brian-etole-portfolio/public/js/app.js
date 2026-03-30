// Main Application JavaScript
document.addEventListener('DOMContentLoaded', () => {
  // Initialize GSAP ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);
  
  // Load dynamic content
  loadServices();
  loadPortfolio();
  loadTestimonials();
  loadBlogPosts();
  loadSocialLinks();
  
  // Initialize animations
  initHeroAnimations();
  initNavbarScroll();
  initMobileMenu();
  initQuoteModal();
  initNewsletterForm();
  initStatsCounter();
  initScrollAnimations();
});

// Load Services from API
async function loadServices() {
  try {
    const response = await fetch('/api/services/services');
    const services = await response.json();
    
    const grid = document.getElementById('services-grid');
    if (grid && services.length > 0) {
      grid.innerHTML = services.map((service, index) => `
        <div class="service-card" style="animation-delay: ${index * 0.1}s">
          <h3>${service.title}</h3>
          <p>${service.description || ''}</p>
          <button class="btn btn-outline request-quote-btn" data-service="${service.title}">Request a Quote</button>
        </div>
      `).join('');
      
      // Add click listeners to quote buttons
      document.querySelectorAll('.request-quote-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          openQuoteModal(btn.dataset.service);
        });
      });
    }
  } catch (error) {
    console.error('Error loading services:', error);
  }
}

// Load Portfolio from API
async function loadPortfolio() {
  try {
    const response = await fetch('/api/portfolio/projects/featured');
    const projects = await response.json();
    
    const scroll = document.getElementById('portfolio-scroll');
    if (scroll && projects.length > 0) {
      scroll.innerHTML = projects.map(project => `
        <a href="/portfolio/${project.slug}" class="portfolio-card">
          <img src="${project.cover_image || '/images/placeholder.jpg'}" alt="${project.title}">
          <div class="portfolio-card-info">
            <h3>${project.title}</h3>
            <p>${project.client_name || ''} • ${project.project_year || ''}</p>
          </div>
        </a>
      `).join('');
    }
  } catch (error) {
    console.error('Error loading portfolio:', error);
  }
}

// Load Testimonials from API
async function loadTestimonials() {
  try {
    const response = await fetch('/api/testimonials/testimonials');
    const testimonials = await response.json();
    
    const container = document.getElementById('testimonials-container');
    if (container && testimonials.length > 0) {
      container.innerHTML = testimonials.map(testimonial => `
        <div class="testimonial-card">
          <blockquote class="testimonial-quote">${testimonial.quote}</blockquote>
          <cite class="testimonial-author">— ${testimonial.client_name}</cite>
          <span class="testimonial-role">${testimonial.client_title || ''}${testimonial.client_company ? ', ' + testimonial.client_company : ''}</span>
        </div>
      `).join('');
    }
  } catch (error) {
    console.error('Error loading testimonials:', error);
  }
}

// Load Blog Posts from API
async function loadBlogPosts() {
  try {
    const response = await fetch('/api/blog/posts');
    const posts = await response.json();
    
    const grid = document.getElementById('blog-grid');
    if (grid && posts.length > 0) {
      grid.innerHTML = posts.slice(0, 3).map(post => `
        <a href="/blog/${post.slug}" class="blog-card">
          <img src="${post.cover_image || '/images/placeholder.jpg'}" alt="${post.title}">
          <div class="blog-card-content">
            <h3>${post.title}</h3>
            <p>${post.excerpt || ''}</p>
          </div>
        </a>
      `).join('');
    }
  } catch (error) {
    console.error('Error loading blog posts:', error);
  }
}

// Load Social Links from API
async function loadSocialLinks() {
  try {
    const response = await fetch('/api/settings/social-links');
    const links = await response.json();
    
    const container = document.getElementById('social-icons');
    if (container && links.length > 0) {
      container.innerHTML = links.map(link => `
        <a href="${link.url}" target="_blank" rel="noopener" aria-label="${link.platform}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <use href="#icon-${link.icon}"></use>
          </svg>
        </a>
      `).join('');
    }
  } catch (error) {
    console.error('Error loading social links:', error);
  }
}

// Hero Animations
function initHeroAnimations() {
  const tl = gsap.timeline({ delay: 0.5 });
  
  // Animate hero words
  tl.to('.hero-heading .word', {
    opacity: 1,
    y: 0,
    duration: 1,
    stagger: 0.2,
    ease: 'power4.out'
  })
  // Animate subheading letters
  .to('.hero-subheading .letter', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    stagger: 0.05,
    ease: 'power3.out'
  }, '-=0.5')
  // Animate CTA buttons
  .from('.hero-cta .btn', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
  }, '-=0.3');
}

// Navbar Scroll Effect
function initNavbarScroll() {
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Mobile Menu
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const menuOverlay = document.querySelector('.mobile-menu-overlay');
  const menuClose = document.querySelector('.mobile-menu-close');
  
  if (menuBtn && menuOverlay) {
    menuBtn.addEventListener('click', () => {
      menuOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
    
    if (menuClose) {
      menuClose.addEventListener('click', () => {
        menuOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
    
    menuOverlay.addEventListener('click', (e) => {
      if (e.target === menuOverlay) {
        menuOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }
}

// Quote Modal
function initQuoteModal() {
  const modal = document.getElementById('quote-modal');
  const closeBtn = modal?.querySelector('.modal-close');
  
  if (modal && closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
    });
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  }
}

function openQuoteModal(serviceName) {
  const modal = document.getElementById('quote-modal');
  const serviceSelect = document.getElementById('service-needed');
  
  if (modal && serviceSelect) {
    serviceSelect.value = serviceName;
    modal.classList.add('active');
  }
}

// Newsletter Form
function initNewsletterForm() {
  const form = document.getElementById('newsletter-form');
  
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);
      
      try {
        const response = await fetch('/api/newsletter/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        
        if (response.ok) {
          alert('Thank you for subscribing!');
          form.reset();
        }
      } catch (error) {
        console.error('Error subscribing:', error);
        alert('Something went wrong. Please try again.');
      }
    });
  }
}

// Stats Counter Animation
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  statNumbers.forEach(stat => {
    ScrollTrigger.create({
      trigger: stat,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        const target = parseInt(stat.dataset.target);
        let current = 0;
        const increment = target / 50;
        
        const updateCounter = () => {
          current += increment;
          if (current < target) {
            stat.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
          } else {
            stat.textContent = target;
          }
        };
        
        updateCounter();
      }
    });
  });
}

// Scroll Animations for Scenes
function initScrollAnimations() {
  // Bio section
  gsap.from('.bio-image-wrapper', {
    scrollTrigger: {
      trigger: '#scene-2',
      start: 'top 70%'
    },
    x: -100,
    opacity: 0,
    duration: 1.2,
    ease: 'power3.out'
  });
  
  gsap.from('.bio-content', {
    scrollTrigger: {
      trigger: '#scene-2',
      start: 'top 70%'
    },
    x: 100,
    opacity: 0,
    duration: 1.2,
    ease: 'power3.out',
    delay: 0.2
  });
  
  // Service cards stagger
  gsap.from('.service-card', {
    scrollTrigger: {
      trigger: '#scene-3',
      start: 'top 70%'
    },
    y: 100,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power3.out'
  });
  
  // Testimonials
  gsap.from('.testimonial-card', {
    scrollTrigger: {
      trigger: '#scene-5',
      start: 'top 70%'
    },
    scale: 0.8,
    opacity: 0,
    duration: 1,
    ease: 'back.out(1.7)'
  });
}

// Quote Form Multi-step
const quoteForm = document.getElementById('quote-form');
if (quoteForm) {
  const steps = quoteForm.querySelectorAll('.form-step');
  const nextButtons = quoteForm.querySelectorAll('.next-step');
  const prevButtons = quoteForm.querySelectorAll('.prev-step');
  const progressFill = document.querySelector('.progress-fill');
  const stepIndicators = document.querySelectorAll('.step-indicator');
  
  let currentStep = 0;
  
  nextButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      if (validateStep(currentStep)) {
        goToStep(currentStep + 1);
      }
    });
  });
  
  prevButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      goToStep(currentStep - 1);
    });
  });
  
  quoteForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(quoteForm);
    const data = Object.fromEntries(formData);
    
    try {
      const response = await fetch('/api/quotes/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      
      if (response.ok) {
        quoteForm.style.display = 'none';
        document.getElementById('form-success').style.display = 'block';
      }
    } catch (error) {
      console.error('Error submitting quote:', error);
      alert('Something went wrong. Please try again.');
    }
  });
  
  function goToStep(step) {
    steps[currentStep].classList.remove('active');
    stepIndicators[currentStep].classList.remove('active');
    
    currentStep = step;
    
    steps[currentStep].classList.add('active');
    stepIndicators[currentStep].classList.add('active');
    
    progressFill.style.width = ((currentStep + 1) / steps.length * 100) + '%';
  }
  
  function validateStep(step) {
    const inputs = steps[step].querySelectorAll('[required]');
    let valid = true;
    
    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = 'red';
        valid = false;
      } else {
        input.style.borderColor = '';
      }
    });
    
    return valid;
  }
}
