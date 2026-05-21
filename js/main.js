/**
 * Main JavaScript File
 * Handles all dynamic content generation and user interactions
 */

// Mobile menu toggle
const initMobileMenu = () => {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });
  }
};

// Theme toggle
const initThemeToggle = () => {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) return;

  // Check for saved theme preference
  const currentTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);

  // Dynamic Theme Color for Mobile Browsers
  const updateThemeColor = (theme) => {
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'light' ? '#f5f7fa' : '#0a0e1a');
    }
  };

  // Set initial theme color
  updateThemeColor(currentTheme);

  const icon = themeToggle.querySelector('i');
  if (currentTheme === 'light') {
    icon.classList.replace('fa-moon', 'fa-sun');
  }

  themeToggle.addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme');
    const newTheme = theme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeColor(newTheme);

    if (newTheme === 'light') {
      icon.classList.replace('fa-moon', 'fa-sun');
    } else {
      icon.classList.replace('fa-sun', 'fa-moon');
    }
  });

  // Mobile Expertise Card Flip
  const expertiseCards = document.querySelectorAll('.expertise-card');
  expertiseCards.forEach(card => {
    card.addEventListener('click', () => {
      card.querySelector('.card-inner').classList.toggle('flipped');
    });
  });
};

// Filter portfolio items
const initPortfolioFilter = () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');

  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const categories = card.getAttribute('data-categories');
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'block';
          // Re-trigger AOS if needed, or simple fade in
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        } else {
          card.style.display = 'none';
          card.style.opacity = '0';
          card.style.transform = 'scale(0.8)';
        }
      });
    });
  });
};

// Generate portfolio cards
const generatePortfolio = () => {
  const portfolioGrid = document.getElementById('portfolioGrid');
  if (!portfolioGrid || typeof portfolioProjects === 'undefined') return;


  portfolioGrid.innerHTML = portfolioProjects.map((project, index) => `
    <div class="portfolio-card" data-categories="${project.categories.join(' ')} product">
      <img src="${project.image}" alt="${project.title}" class="portfolio-image" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300/D4A54A/0a0e1a?text=${encodeURIComponent(project.title)}'">
      <div class="portfolio-overlay">
        <h3 class="portfolio-title">${project.title}</h3>
        <p class="portfolio-category">${project.category.replace('-', ' ').toUpperCase()}</p>
        <div class="portfolio-tags">
          ${project.tags.map(tag => `<span class="portfolio-tag">${tag}</span>`).join('')}
        </div>
        <button class="btn btn-sm btn-primary mt-3" style="width: 100%; margin-top: 15px;">View Case Study</button>
      </div>
    </div>
  `).join('');

  // Add click event to navigate to project page
  const cards = portfolioGrid.querySelectorAll('.portfolio-card');
  cards.forEach((card, index) => {
    card.addEventListener('click', () => {
      if (portfolioProjects[index].link) {
        window.location.href = portfolioProjects[index].link;
      }
    });
  });
};

// Show project modal (basic implementation)
const showProjectModal = (project) => {
  // Create modal if it doesn't exist
  let modal = document.getElementById('projectModal');

  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'projectModal';
    modal.className = 'portfolio-modal';
    modal.innerHTML = `
      <div class="modal-backdrop"></div>
      <div class="modal-content">
        <button class="modal-close" aria-label="Close modal">
          <i class="fas fa-times"></i>
        </button>
        <div class="modal-body"></div>
      </div>
    `;
    document.body.appendChild(modal);

    // Close modal handlers
    const backdrop = modal.querySelector('.modal-backdrop');
    const closeBtn = modal.querySelector('.modal-close');

    backdrop.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });

    closeBtn.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });
  }

  // Populate modal content
  const modalBody = modal.querySelector('.modal-body');
  modalBody.innerHTML = `
    <img src="${project.image}" alt="${project.title}" class="modal-image" onerror="this.src='https://via.placeholder.com/800x500/D4A54A/0a0e1a?text=${encodeURIComponent(project.title)}'">
    <div class="modal-details">
      <h2>${project.title}</h2>
      <p class="modal-client"><strong>Client:</strong> ${project.client}</p>
      
      <div class="modal-section">
        <h3>Challenge</h3>
        <p>${project.challenge}</p>
      </div>
      
      <div class="modal-section">
        <h3>Solution</h3>
        <p>${project.solution}</p>
      </div>
      
      <div class="modal-section">
        <h3>Results</h3>
        <p>${project.results}</p>
      </div>
      
      <div class="modal-tags">
        <strong>Technologies:</strong>
        ${project.tags.map(tag => `<span class="portfolio-tag">${tag}</span>`).join('')}
      </div>
    </div>
  `;

  // Add modal styles if not already added
  if (!document.getElementById('modalStyles')) {
    const style = document.createElement('style');
    style.id = 'modalStyles';
    style.textContent = `
      .portfolio-modal {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        pointer-events: none;
        transition: opacity 0.3s ease;
      }
      
      .portfolio-modal.active {
        opacity: 1;
        pointer-events: all;
      }
      
      .modal-backdrop {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(10, 14, 26, 0.95);
        backdrop-filter: blur(10px);
      }
      
      .modal-content {
        position: relative;
        max-width: 900px;
        width: 90%;
        max-height: 90vh;
        background: var(--bg-secondary);
        border-radius: var(--radius-lg);
        border: 2px solid var(--gold);
        box-shadow: var(--shadow-xl);
        overflow-y: auto;
        z-index: 1;
      }
      
      .modal-close {
        position: absolute;
        top: 1rem;
        right: 1rem;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: var(--gradient-gold);
        color: var(--bg-primary);
        border: none;
        cursor: pointer;
        font-size: 1.2rem;
        z-index: 2;
        transition: var(--transition-normal);
      }
      
      .modal-close:hover {
        transform: scale(1.1) rotate(90deg);
      }
      
      .modal-image {
        width: 100%;
        height: 400px;
        object-fit: cover;
        border-radius: var(--radius-lg) var(--radius-lg) 0 0;
      }
      
      .modal-details {
        padding: 2rem;
      }
      
      .modal-details h2 {
        color: var(--gold);
        font-size: 2rem;
        margin-bottom: 1rem;
      }
      
      .modal-client {
        color: var(--blue-light);
        margin-bottom: 2rem;
      }
      
      .modal-section {
        margin-bottom: 2rem;
      }
      
      .modal-section h3 {
        color: var(--gold);
        font-size: 1.3rem;
        margin-bottom: 0.5rem;
      }
      
      .modal-section p {
        color: var(--text-secondary);
        line-height: 1.8;
      }
      
      .modal-tags {
        padding-top: 2rem;
        border-top: 1px solid rgba(212, 165, 74, 0.2);
      }
      
      .modal-tags strong {
        color: var(--gold);
        margin-right: 1rem;
      }
    `;
    document.head.appendChild(style);
  }

  // Show modal
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

// Generate testimonials carousel
const generateTestimonials = () => {
  const carousel = document.getElementById('testimonialsCarousel');
  if (!carousel || typeof testimonials === 'undefined') return;

  carousel.innerHTML = testimonials.map((testimonial, index) => {
    let className = 'testimonial-card hidden';
    if (index === 0) className = 'testimonial-card active';
    else if (index === 1) className = 'testimonial-card next';
    else if (index === testimonials.length - 1) className = 'testimonial-card prev';

    return `
      <div class="${className}" data-index="${index}">
        <div class="quote-icon">
          <i class="fas fa-quote-left"></i>
        </div>
        <p class="testimonial-text">${testimonial.quote}</p>
        <div class="testimonial-author">
          <img src="${testimonial.photo}" alt="${testimonial.name}" class="author-photo" onerror="this.src='https://via.placeholder.com/60/D4A54A/0a0e1a?text=${testimonial.name.charAt(0)}'">
          <div class="author-info">
            <h4>${testimonial.name}</h4>
            <p>${testimonial.role}, ${testimonial.company}</p>
          </div>
        </div>
      </div>
    `;
  }).join('');

  // Initialize carousel controls
  initTestimonialsCarousel();
};

// Testimonials carousel controls
let currentTestimonial = 0;

const initTestimonialsCarousel = () => {
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');

  if (!prevBtn || !nextBtn || typeof testimonials === 'undefined') return;

  const updateCarousel = () => {
    const cards = document.querySelectorAll('.testimonial-card');

    cards.forEach((card, index) => {
      card.classList.remove('active', 'prev', 'next', 'hidden');

      if (index === currentTestimonial) {
        card.classList.add('active');
      } else if (index === (currentTestimonial - 1 + testimonials.length) % testimonials.length) {
        card.classList.add('prev');
      } else if (index === (currentTestimonial + 1) % testimonials.length) {
        card.classList.add('next');
      } else {
        card.classList.add('hidden');
      }
    });
  };

  nextBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    updateCarousel();
  });

  prevBtn.addEventListener('click', () => {
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    updateCarousel();
  });

  // Auto-advance every 5 seconds
  setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    updateCarousel();
  }, 5000);
};

const WEB3FORMS_ACCESS_KEY = 'f39cbbdb-25ea-462f-89f4-ada0bdf6da67';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const submitToWeb3Forms = async (payload) => {
  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      from_name: '2Men Creative Studio Website',
      ...payload
    })
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok || result.success === false) {
    throw new Error(result.message || 'Unable to send the form right now.');
  }

  return result;
};

// Contact form handling
const initContactForm = () => {
  const form = document.getElementById('contactForm');
  const successMessage = document.getElementById('formSuccess');
  const serviceSelect = document.getElementById('service');
  const otherServiceGroup = document.getElementById('otherServiceGroup');
  const otherServiceInput = document.getElementById('otherService');

  if (!form) return;

  // Toggle "Other Service" input visibility
  if (serviceSelect && otherServiceGroup) {
    serviceSelect.addEventListener('change', () => {
      if (serviceSelect.value === 'other') {
        otherServiceGroup.style.display = 'block';
        otherServiceInput.required = true;
      } else {
        otherServiceGroup.style.display = 'none';
        otherServiceInput.required = false;
        otherServiceInput.value = '';
      }
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
      name: document.getElementById('name').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      service: document.getElementById('service').value,
      otherService: document.getElementById('otherService').value,
      message: document.getElementById('message').value
    };

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill in all required fields');
      return;
    }

    if (formData.service === 'other' && !formData.otherService) {
      alert('Please specify the other service');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address');
      return;
    }

    // Show loading state
    const submitBtn = form.querySelector('.submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoader.style.display = 'inline-block';

    try {
      // Determine actual service name
      let serviceName = formData.service;
      if (serviceName === 'other') {
        serviceName = `Other: ${formData.otherService}`;
      } else {
        // Convert value to readable text if possible, e.g., 'brand-strategy' -> 'Brand Strategy'
        // This is optional but looks nicer in WhatsApp
        const option = serviceSelect.querySelector(`option[value="${serviceName}"]`);
        if (option) serviceName = option.text;
      }

      await submitToWeb3Forms({
        subject: `New 2Men Creative Studio Inquiry - ${serviceName}`,
        name: formData.name,
        email: formData.email,
        phone: formData.phone || 'Not provided',
        service: serviceName,
        message: formData.message,
        brand: '2Men Creative Studio',
        founder: 'Ocharive John'
      });

      form.style.display = 'none';
      successMessage.classList.add('show');

      // Reset form after a delay (longer delay to ensure user sees success)
      setTimeout(() => {
        form.reset();
        form.style.display = 'flex';
        successMessage.classList.remove('show');
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoader.style.display = 'none';

        // Also hide other service group
        if (otherServiceGroup) otherServiceGroup.style.display = 'none';
      }, 5000);

    } catch (error) {
      console.error('Form submission error:', error);
      alert('Something went wrong while sending your inquiry. Please try again.');

      submitBtn.disabled = false;
      btnText.style.display = 'inline';
      btnLoader.style.display = 'none';
    }
  });
};

// Newsletter form handling
const initNewsletterForm = () => {
  const forms = document.querySelectorAll('.newsletter-form');
  if (!forms.length) return;

  forms.forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const emailInput = form.querySelector('.newsletter-input');
      const email = emailInput ? emailInput.value.trim() : '';

      if (!email) {
        alert('Please enter your email address');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
      }

      const submitButton = form.querySelector('button[type="submit"]');
      if (submitButton) submitButton.disabled = true;

      try {
        await submitToWeb3Forms({
          subject: 'New 2Men Creative Studio Footer Enquiry',
          name: 'Website footer enquiry',
          email,
          message: 'A visitor submitted their email through a 2Men Creative Studio footer enquiry form.',
          brand: '2Men Creative Studio',
          founder: 'Ocharive John'
        });

        alert('Thank you. Your enquiry has been sent.');
        form.reset();
      } catch (error) {
        console.error('Newsletter signup error:', error);
        alert('Something went wrong. Please try again later.');
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  });
};

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  // Initialize animations (from animations.js)
  if (typeof initAnimations === 'function') {
    initAnimations();
  }

  // Initialize all features
  initMobileMenu();
  initThemeToggle();
  generatePortfolio();
  initPortfolioFilter();
  generateTestimonials();
  initContactForm();
  initNewsletterForm();

  // Log success
  console.log('%c✨ Portfolio loaded successfully!', 'color: #D4A54A; font-size: 16px; font-weight: bold;');
  console.log('%cBuilt with ❤️ and advanced web technologies', 'color: #2B5F9E; font-size: 12px;');
});

// Handle page visibility change (pause animations when tab is hidden)
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    // Pause animations
    document.body.style.animationPlayState = 'paused';
  } else {
    // Resume animations
    document.body.style.animationPlayState = 'running';
  }
});
