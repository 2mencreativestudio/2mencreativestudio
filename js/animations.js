/**
 * Animation Effects
 * Handles all scroll animations, 3D effects, and visual enhancements
 */

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const animateOnScroll = () => {
    const elements = document.querySelectorAll('[data-aos]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                // Optional: Unobserve after animation
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    elements.forEach(el => {
        observer.observe(el);
    });
};

// Create hero particles
const createHeroParticles = () => {
    const particlesContainer = document.getElementById('heroParticles');
    if (!particlesContainer) return;

    const particleCount = 30;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'hero-particle';

        // Random position
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;

        // Random animation delay and duration
        particle.style.animationDelay = `${Math.random() * 20}s`;
        particle.style.animationDuration = `${15 + Math.random() * 10}s`;

        particlesContainer.appendChild(particle);
    }
};

// Counter animation for stats
const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps
                let current = 0;

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        entry.target.textContent = Math.floor(current) + (entry.target.textContent.includes('%') ? '%' : '+');
                        requestAnimationFrame(updateCounter);
                    } else {
                        entry.target.textContent = target + (entry.target.textContent.includes('%') ? '%' : '+');
                    }
                };

                updateCounter();
                entry.target.classList.add('counted');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
};

// Animate skill bars
const animateSkillBars = () => {
    const skillBars = document.querySelectorAll('.skill-bar');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animate')) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    skillBars.forEach(bar => observer.observe(bar));
};

// Smooth parallax effect for about section photo
const initParallax = () => {
    // Parallax disabled for about section photo
};

// 3D tilt effect on hover
const init3DTilt = () => {
    const tiltElements = document.querySelectorAll('.about-photo, .profile-card');

    tiltElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = '';
        });
    });
};

// Loading screen animation
const hideLoadingScreen = () => {
    const loadingScreen = document.getElementById('loadingScreen');
    if (!loadingScreen) return;

    setTimeout(() => {
        loadingScreen.classList.add('hide');
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 600);
    }, 1500); // Show loading for 1.5 seconds
};

// Scroll progress indicator
const updateScrollProgress = () => {
    const scrollProgress = document.getElementById('scrollProgress');
    if (!scrollProgress) return;

    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + '%';
    });
};

// Navbar scroll effect
const initNavbarScroll = () => {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Optional: Hide navbar on scroll down, show on scroll up
        // if (currentScroll > lastScroll && currentScroll > 500) {
        //   navbar.style.transform = 'translateY(-100%)';
        // } else {
        //   navbar.style.transform = 'translateY(0)';
        // }

        lastScroll = currentScroll;
    });
};

// Active nav link on scroll
const updateActiveNavLink = () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
};

// Back to top button
const initBackToTop = () => {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
};

// Smooth scroll for anchor links
const initSmoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed navbar

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navMenu = document.getElementById('navMenu');
                const hamburger = document.getElementById('hamburger');
                if (navMenu && hamburger) {
                    navMenu.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });
};

// Add magnetic effect to buttons
const initMagneticEffect = () => {
    const magneticElements = document.querySelectorAll('.btn-primary');

    magneticElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const maxDistance = 50;
            const distance = Math.sqrt(x * x + y * y);

            if (distance < maxDistance) {
                const moveX = (x / maxDistance) * 10;
                const moveY = (y / maxDistance) * 10;
                element.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
            }
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = '';
        });
    });
};

// Portfolio filter animation
const initPortfolioFilters = () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            // Animate cards
            portfolioCards.forEach(card => {
                const categories = card.getAttribute('data-categories');

                if (filter === 'all' || categories.includes(filter)) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
};

// Timeline line drawing animation
const initTimelineAnimation = () => {
    const timelineLine = document.querySelector('.timeline-line');
    if (!timelineLine) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                timelineLine.style.animation = 'drawLine 2s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    observer.observe(timelineLine);
};

// Add CSS animation keyframes dynamically if needed
const addAOSStyles = () => {
    const style = document.createElement('style');
    style.textContent = `
    [data-aos] {
      opacity: 0;
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    [data-aos].aos-animate {
      opacity: 1;
    }
    
    [data-aos="fade-up"].aos-animate {
      transform: translateY(0);
    }
    
    [data-aos="fade-up"] {
      transform: translateY(50px);
    }
    
    [data-aos="fade-down"].aos-animate {
      transform: translateY(0);
    }
    
    [data-aos="fade-down"] {
      transform: translateY(-50px);
    }
    
    [data-aos="fade-left"].aos-animate {
      transform: translateX(0);
    }
    
    [data-aos="fade-left"] {
      transform: translateX(-50px);
    }
    
    [data-aos="fade-right"].aos-animate {
      transform: translateX(0);
    }
    
    [data-aos="fade-right"] {
      transform: translateX(50px);
    }
    
    [data-aos="zoom-in"].aos-animate {
      transform: scale(1);
    }
    
    [data-aos="zoom-in"] {
      transform: scale(0.8);
    }
  `;
    document.head.appendChild(style);
};

// Initialize all animations
window.initAnimations = () => {
    addAOSStyles();
    hideLoadingScreen();
    createHeroParticles();
    animateOnScroll();
    animateCounters();
    animateSkillBars();
    initParallax();
    init3DTilt();
    updateScrollProgress();
    initNavbarScroll();
    updateActiveNavLink();
    initBackToTop();
    initSmoothScroll();
    initMagneticEffect();
    initPortfolioFilters();
    initTimelineAnimation();
};

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { initAnimations };
}
