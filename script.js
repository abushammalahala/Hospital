/**
 * CreatorCare Clinic - Interactive JavaScript
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initNavigation();
    initMobileMenu();
    initPortalTabs();
    initFormValidation();
    initScrollAnimations();
    initSmoothScroll();
});

/**
 * Navigation - Sticky header effect
 */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Set active nav link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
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
}

/**
 * Mobile Menu - Hamburger toggle
 */
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Update aria-expanded
        const isExpanded = hamburger.classList.contains('active');
        hamburger.setAttribute('aria-expanded', isExpanded);
    });
    
    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    });
}

/**
 * Portal Tabs - Login/Signup switching
 */
function initPortalTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const portalForms = document.querySelectorAll('.portal-form');
    const switchTabs = document.querySelectorAll('.switch-tab');
    const portalSuccess = document.getElementById('portal-success');
    
    // Tab button click
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab button
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding form
            portalForms.forEach(form => {
                form.classList.remove('active');
                if (form.id === `${tabId}-form`) {
                    form.classList.add('active');
                }
            });
            
            // Hide success message
            portalSuccess.classList.remove('show');
        });
    });
    
    // Switch tab buttons (in form footer)
    switchTabs.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Update active tab button
            tabBtns.forEach(b => b.classList.remove('active'));
            document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');
            
            // Show corresponding form
            portalForms.forEach(form => {
                form.classList.remove('active');
                if (form.id === `${tabId}-form`) {
                    form.classList.add('active');
                }
            });
            
            // Hide success message
            portalSuccess.classList.remove('show');
        });
    });
    
    // Login form submission
    const loginForm = document.getElementById('login-form');
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateLoginForm()) {
            // Simulate successful login
            showPortalSuccess();
        }
    });
    
    // Signup form submission
    const signupForm = document.getElementById('signup-form');
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateSignupForm()) {
            // Simulate successful signup
            showPortalSuccess();
        }
    });
    
    function showPortalSuccess() {
        portalForms.forEach(form => form.classList.remove('active'));
        document.querySelector('.portal-tabs').style.display = 'none';
        portalSuccess.classList.add('show');
        
        // Reset after 3 seconds
        setTimeout(function() {
            portalSuccess.classList.remove('show');
            document.querySelector('.portal-tabs').style.display = 'flex';
            document.querySelector('[data-tab="login"]').click();
            loginForm.reset();
            signupForm.reset();
            clearErrors();
        }, 3000);
    }
}

/**
 * Form Validation
 */
function initFormValidation() {
    // Contact form validation
    const contactForm = document.getElementById('contact-form');
    const contactSuccess = document.getElementById('contact-success');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateContactForm()) {
            // Show success message
            contactForm.classList.add('hidden');
            contactSuccess.classList.add('show');
            
            // Reset form after 3 seconds
            setTimeout(function() {
                contactForm.reset();
                contactForm.classList.remove('hidden');
                contactSuccess.classList.remove('show');
            }, 3000);
        }
    });
}

function validateLoginForm() {
    let isValid = true;
    const email = document.getElementById('login-email');
    const password = document.getElementById('login-password');
    
    // Clear previous errors
    clearErrors();
    
    // Email validation
    if (!email.value.trim()) {
        showError('login-email', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showError('login-email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Password validation
    if (!password.value.trim()) {
        showError('login-password', 'Password is required');
        isValid = false;
    } else if (password.value.length < 6) {
        showError('login-password', 'Password must be at least 6 characters');
        isValid = false;
    }
    
    return isValid;
}

function validateSignupForm() {
    let isValid = true;
    const name = document.getElementById('signup-name');
    const email = document.getElementById('signup-email');
    const password = document.getElementById('signup-password');
    const confirm = document.getElementById('signup-confirm');
    
    // Clear previous errors
    clearErrors();
    
    // Name validation
    if (!name.value.trim()) {
        showError('signup-name', 'Name is required');
        isValid = false;
    } else if (name.value.trim().length < 2) {
        showError('signup-name', 'Name must be at least 2 characters');
        isValid = false;
    }
    
    // Email validation
    if (!email.value.trim()) {
        showError('signup-email', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showError('signup-email', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Password validation
    if (!password.value.trim()) {
        showError('signup-password', 'Password is required');
        isValid = false;
    } else if (password.value.length < 6) {
        showError('signup-password', 'Password must be at least 6 characters');
        isValid = false;
    }
    
    // Confirm password validation
    if (!confirm.value.trim()) {
        showError('signup-confirm', 'Please confirm your password');
        isValid = false;
    } else if (confirm.value !== password.value) {
        showError('signup-confirm', 'Passwords do not match');
        isValid = false;
    }
    
    return isValid;
}

function validateContactForm() {
    let isValid = true;
    const name = document.getElementById('contact-name');
    const email = document.getElementById('contact-email');
    const subject = document.getElementById('contact-subject');
    const message = document.getElementById('contact-message');
    
    // Clear previous errors
    const formGroups = document.querySelectorAll('.contact-form .form-group');
    formGroups.forEach(group => group.classList.remove('error'));
    
    // Name validation
    if (!name.value.trim()) {
        showContactError(name, 'Name is required');
        isValid = false;
    }
    
    // Email validation
    if (!email.value.trim()) {
        showContactError(email, 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showContactError(email, 'Please enter a valid email address');
        isValid = false;
    }
    
    // Subject validation
    if (!subject.value) {
        showContactError(subject, 'Please select a subject');
        isValid = false;
    }
    
    // Message validation
    if (!message.value.trim()) {
        showContactError(message, 'Message is required');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showContactError(message, 'Message must be at least 10 characters');
        isValid = false;
    }
    
    return isValid;
}

function showError(fieldId, message) {
    const errorElement = document.getElementById(`${fieldId}-error`);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function showContactError(input, message) {
    const formGroup = input.closest('.form-group');
    let errorElement = formGroup.querySelector('.error-message');
    
    if (!errorElement) {
        errorElement = document.createElement('span');
        errorElement.className = 'error-message';
        formGroup.appendChild(errorElement);
    }
    
    errorElement.textContent = message;
    formGroup.classList.add('error');
}

function clearErrors() {
    // Clear login errors
    document.getElementById('login-email-error').textContent = '';
    document.getElementById('login-password-error').textContent = '';
    
    // Clear signup errors
    document.getElementById('signup-name-error').textContent = '';
    document.getElementById('signup-email-error').textContent = '';
    document.getElementById('signup-password-error').textContent = '';
    document.getElementById('signup-confirm-error').textContent = '';
    
    // Clear contact form errors
    const contactErrors = document.querySelectorAll('.contact-form .error-message');
    contactErrors.forEach(err => err.remove());
    
    const contactFormGroups = document.querySelectorAll('.contact-form .form-group');
    contactFormGroups.forEach(group => group.classList.remove('error'));
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Scroll Animations
 */
function initScrollAnimations() {
    // Check if reduced motion is preferred
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
        // Show all elements immediately
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            el.classList.add('visible');
        });
        return;
    }
    
    // Observer for scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Elements to animate
    const animateElements = document.querySelectorAll(
        '.service-card, .team-card, .blog-card, .fact-card, .info-item'
    );
    
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

/**
 * Smooth Scroll for Navigation Links
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .animate-on-scroll {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .animate-on-scroll.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .form-group.error input,
    .form-group.error select,
    .form-group.error textarea {
        border-color: #E74C3C;
    }
`;
document.head.appendChild(style);
