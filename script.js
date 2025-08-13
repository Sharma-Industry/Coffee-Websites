// Coffee Shop Website JavaScript
// Author: Bean & Brew Development Team
// Description: Interactive features for the coffee shop website

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // Global variables
  const navbar = document.getElementById('navbar');
  const navMenu = document.getElementById('nav-menu');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');
  const menuFilters = document.querySelectorAll('.menu-filter');
  const menuItems = document.querySelectorAll('.menu-item');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.getElementById('gallery-modal');
  const modalImage = document.getElementById('modal-image');
  const closeModal = document.querySelector('.close');
  const contactForm = document.getElementById('contact-form');
  const newsletterForm = document.querySelector('.newsletter-form');
  const scrollIndicator = document.querySelector('.scroll-indicator');

  // Initialize all features
  init();

  function init() {
    setupNavigation();
    setupScrollEffects();
    setupMenuFiltering();
    setupGallery();
    setupForms();
    setupAnimations();
    setupSmoothScrolling();
    setupLazyLoading();
  }

  // Navigation functionality
  function setupNavigation() {
    // Mobile menu toggle
    if (mobileMenu) {
      mobileMenu.addEventListener('click', toggleMobileMenu);
    }

    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        closeMobileMenu();
      }
    });

    // Active link highlighting
    highlightActiveSection();
    window.addEventListener('scroll', throttle(highlightActiveSection, 100));
  }

  function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
  }

  function closeMobileMenu() {
    navMenu.classList.remove('active');
    mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Scroll effects
  function setupScrollEffects() {
    window.addEventListener('scroll', throttle(handleScroll, 10));

    // Scroll to top on page load
    window.addEventListener('load', () => {
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    });
  }

  function handleScroll() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    // Navbar background
    if (scrolled > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero && scrolled < hero.offsetHeight) {
      hero.style.transform = `translateY(${rate}px)`;
    }

    // Fade in animations
    animateOnScroll();
  }

  // Active section highlighting
  function highlightActiveSection() {
    let currentSection = '';
    const scrollPosition = window.pageYOffset + 100;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  }

  // Menu filtering functionality
  function setupMenuFiltering() {
    menuFilters.forEach(filter => {
      filter.addEventListener('click', () => {
        const filterValue = filter.getAttribute('data-filter');

        // Update active filter
        menuFilters.forEach(f => f.classList.remove('active'));
        filter.classList.add('active');

        // Filter menu items
        filterMenuItems(filterValue);
      });
    });
  }

  function filterMenuItems(filter) {
    menuItems.forEach(item => {
      const categories = item.getAttribute('data-category').split(' ');

      if (filter === 'all' || categories.includes(filter)) {
        item.classList.remove('hidden');
        item.style.animation = 'fadeInUp 0.5s ease forwards';
      } else {
        item.classList.add('hidden');
      }
    });
  }

  // Gallery functionality
  function setupGallery() {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').src;
        const imgAlt = item.querySelector('img').alt;

        modalImage.src = imgSrc;
        modalImage.alt = imgAlt;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
      });
    });

    // Close modal
    if (closeModal) {
      closeModal.addEventListener('click', closeGalleryModal);
    }

    modal?.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeGalleryModal();
      }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.style.display === 'block') {
        closeGalleryModal();
      }
    });
  }

  function closeGalleryModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }

  // Form handling
  function setupForms() {
    // Contact form
    if (contactForm) {
      contactForm.addEventListener('submit', handleContactForm);

      // Real-time validation
      const inputs = contactForm.querySelectorAll('input, textarea');
      inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => clearErrors(input));
      });
    }

    // Newsletter form
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', handleNewsletterForm);
    }
  }

  function handleContactForm(e) {
    e.preventDefault();

    const formData = new FormData(contactForm);
    const formFields = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message')
    };

    // Validate all fields
    let isValid = true;
    Object.keys(formFields).forEach(fieldName => {
      const field = contactForm.querySelector(`[name="${fieldName}"]`);
      if (!validateField(field)) {
        isValid = false;
      }
    });

    if (isValid) {
      // Simulate form submission
      showFormSuccess();
      contactForm.reset();

      // In a real application, you would send the data to a server
      console.log('Form submitted:', formFields);
    }
  }

  function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    const errorElement = document.getElementById(`${fieldName}-error`);

    let isValid = true;
    let errorMessage = '';

    // Check if field is empty
    if (!value) {
      errorMessage = `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
      isValid = false;
    } else {
      // Specific validations
      switch (fieldName) {
        case 'email':
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(value)) {
            errorMessage = 'Please enter a valid email address';
            isValid = false;
          }
          break;
        case 'name':
          if (value.length < 2) {
            errorMessage = 'Name must be at least 2 characters long';
            isValid = false;
          }
          break;
        case 'message':
          if (value.length < 10) {
            errorMessage = 'Message must be at least 10 characters long';
            isValid = false;
          }
          break;
      }
    }

    // Display error
    if (errorElement) {
      errorElement.textContent = errorMessage;
      errorElement.classList.toggle('show', !isValid);
    }

    field.style.borderColor = isValid ? '#e0e0e0' : '#e74c3c';

    return isValid;
  }

  function clearErrors(field) {
    const errorElement = document.getElementById(`${field.name}-error`);
    if (errorElement) {
      errorElement.classList.remove('show');
    }
    field.style.borderColor = '#e0e0e0';
  }

  function showFormSuccess() {
    const successElement = document.getElementById('form-success');
    if (successElement) {
      successElement.classList.add('show');
      setTimeout(() => {
        successElement.classList.remove('show');
      }, 5000);
    }
  }

  function handleNewsletterForm(e) {
    e.preventDefault();

    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const email = emailInput.value.trim();

    if (email && validateEmail(email)) {
      // Simulate newsletter subscription
      showNotification('Thank you for subscribing to our newsletter!', 'success');
      emailInput.value = '';
    } else {
      showNotification('Please enter a valid email address', 'error');
    }
  }

  function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // Smooth scrolling
  function setupSmoothScrolling() {
    // Scroll indicator
    if (scrollIndicator) {
      scrollIndicator.addEventListener('click', () => {
        document.getElementById('about').scrollIntoView({
          behavior: 'smooth'
        });
      });
    }

    // Navigation links smooth scrolling
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
          const offsetTop = targetSection.offsetTop - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // Animation on scroll
  function setupAnimations() {
    // Add fade-in class to elements
    const animatedElements = document.querySelectorAll('.section-header, .about-item, .menu-item, .gallery-item, .contact-item');
    animatedElements.forEach(element => {
      element.classList.add('fade-in');
    });

    // Trigger animations on scroll
    animateOnScroll();
  }

  function animateOnScroll() {
    const fadeElements = document.querySelectorAll('.fade-in');

    fadeElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;

      if (elementTop < window.innerHeight - elementVisible) {
        element.classList.add('visible');
      }
    });
  }

  // Lazy loading for images
  function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.classList.remove('loading');
            observer.unobserve(img);
          }
        });
      });

      const images = document.querySelectorAll('img');
      images.forEach(img => {
        img.classList.add('loading');
        imageObserver.observe(img);
      });
    }
  }

  // Utility functions
  function throttle(func, limit) {
    let inThrottle;
    return function () {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    }
  }

  function debounce(func, wait, immediate) {
    let timeout;
    return function () {
      const context = this;
      const args = arguments;
      const later = function () {
        timeout = null;
        if (!immediate) func.apply(context, args);
      };
      const callNow = immediate && !timeout;
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
      if (callNow) func.apply(context, args);
    };
  }

  function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Style the notification
    notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#d4edda' : '#f8d7da'};
            color: ${type === 'success' ? '#155724' : '#721c24'};
            padding: 1rem;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            z-index: 1500;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
      notification.style.opacity = '1';
      notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after 5 seconds
    setTimeout(() => {
      notification.style.opacity = '0';
      notification.style.transform = 'translateX(100%)';
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 5000);
  }

  // Performance optimization
  function optimizePerformance() {
    // Preload critical images
    const criticalImages = [
      'https://pixabay.com/get/g1880fa378bf9ea3203981cf9f807bdf24e949c53da4b70b67e7eab621630faeeb1b748ab850cd52706b69be3378e2cbb674d3c912110a12bf386c1d55ed3b879_1280.jpg'
    ];

    criticalImages.forEach(src => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = src;
      document.head.appendChild(link);
    });

    // Add loading states to menu items
    menuItems.forEach(item => {
      const img = item.querySelector('img');
      if (img) {
        img.addEventListener('load', () => {
          item.classList.remove('loading');
        });
      }
    });
  }

  // Error handling
  window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
    // In production, you might want to send this to an error tracking service
  });

  // Initialize performance optimizations
  optimizePerformance();

  // Accessibility enhancements
  function setupAccessibility() {
    // Skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'sr-only';
    skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: var(--primary-color);
            color: white;
            padding: 8px;
            text-decoration: none;
            z-index: 2000;
            transition: top 0.3s;
        `;

    skipLink.addEventListener('focus', () => {
      skipLink.style.top = '6px';
    });

    skipLink.addEventListener('blur', () => {
      skipLink.style.top = '-40px';
    });

    document.body.insertBefore(skipLink, document.body.firstChild);

    // Add main landmark
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.setAttribute('role', 'main');
      aboutSection.id = 'main';
    }

    // Improve focus management for modal
    if (modal) {
      modal.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          e.preventDefault();
          closeModal.focus();
        }
      });
    }
  }

  // Initialize accessibility features
  setupAccessibility();

  // Service Worker registration (for offline functionality)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      // In a production environment, you would register a service worker here
      // navigator.serviceWorker.register('/sw.js');
    });
  }

  // Handle online/offline status
  window.addEventListener('online', () => {
    showNotification('You are back online!', 'success');
  });

  window.addEventListener('offline', () => {
    showNotification('You are currently offline', 'info');
  });

  console.log('Bean & Brew website loaded successfully! ☕');
});

// Export for testing (if needed)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    // Export functions for testing
  };
}

const loginLogoutLink = document.getElementById('loginLogoutLink');

// Check login status
if (localStorage.getItem('isLoggedIn') === 'true') {
  loginLogoutLink.textContent = 'Logout';
  loginLogoutLink.href = '#'; // prevent going to login directly

  loginLogoutLink.addEventListener('click', (e) => {
    e.preventDefault();
    localStorage.removeItem('isLoggedIn'); // clear login
    window.location.href = 'login.html'; // go back to login page
  });
} else {
  // If not logged in, ensure link goes to login page
  loginLogoutLink.textContent = 'Login';
  loginLogoutLink.href = 'login.html';
}