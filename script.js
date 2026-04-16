// ============================================
// SAANICH PENINSULA SEWER & DRAINAGE
// Premium Website JavaScript
// ============================================

// Navbar Scroll Effect
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Scroll-triggered animations
    observeElements();

    // Form handling
    handleFormSubmission();
});

// Intersection Observer for scroll animations
function observeElements() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                entry.target.style.animationDelay = '0.2s';
                observer.unobserve(entry.target);
            }
        });
    }, options);

    // Observe all service cards, feature cards, testimonial cards, and other elements
    const elementsToObserve = document.querySelectorAll(
        '.service-card, .feature-card, .testimonial-card, .stat, .about-content, .about-image'
    );
    
    elementsToObserve.forEach(el => {
        observer.observe(el);
    });
}

// Form Submission Handler
function handleFormSubmission() {
    const form = document.getElementById('quote-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            
            // Show success message (in production, this would send to a server)
            showSuccessMessage(form);
            
            // Reset form
            form.reset();
        });
    }
}

// Success Message Display
function showSuccessMessage(form) {
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.innerHTML = `
        <div class="success-content">
            <i class="fas fa-check-circle"></i>
            <h4>Request Received!</h4>
            <p>Thank you for contacting us. We'll be in touch shortly with a free quote.</p>
        </div>
    `;
    
    // Add styles dynamically
    const style = document.createElement('style');
    style.innerHTML = `
        .success-message {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--color-white);
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            max-width: 400px;
            animation: slideIn 0.4s ease-out;
        }

        .success-content {
            text-align: center;
        }

        .success-content i {
            font-size: 3rem;
            color: var(--color-cyan);
            margin-bottom: 1rem;
            display: block;
        }

        .success-content h4 {
            color: var(--color-navy);
            margin-bottom: 0.5rem;
            font-size: 1.3rem;
        }

        .success-content p {
            color: var(--color-text-light);
        }

        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translate(-50%, -60%);
            }
            to {
                opacity: 1;
                transform: translate(-50%, -50%);
            }
        }

        .success-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            z-index: 9999;
            animation: fadeIn 0.3s ease-out;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
            }
            to {
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add overlay
    const overlay = document.createElement('div');
    overlay.className = 'success-overlay';
    document.body.appendChild(overlay);
    document.body.appendChild(successMessage);
    
    // Remove on click
    overlay.addEventListener('click', function() {
        successMessage.remove();
        overlay.remove();
    });
    
    // Auto-remove after 4 seconds
    setTimeout(function() {
        if (successMessage.parentNode) {
            successMessage.remove();
            overlay.remove();
        }
    }, 4000);
}

// Smooth scroll behavior for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                // Account for fixed navbar height
                const navHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Phone number handling
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function() {
        // This will trigger the device's phone dialer
        // No additional action needed - browser handles it
    });
});

// Logo click to scroll to top
document.querySelector('.logo-section')?.addEventListener('click', function(e) {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Counter animation for stats (optional enhancement)
function animateCounters() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const target = stat.textContent;
        const isRating = target.includes('★');
        
        if (isRating) {
            // Skip animation for star ratings
            return;
        }
        
        const final = parseInt(target);
        let current = 0;
        const increment = final / 50;
        const counterInterval = setInterval(() => {
            current += increment;
            if (current >= final) {
                stat.textContent = target;
                clearInterval(counterInterval);
            } else {
                stat.textContent = Math.floor(current) + '+';
            }
        }, 20);
    });
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
});

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Mobile menu toggle (if you add a mobile menu button)
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu on link click
    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Add keyboard accessibility
document.querySelectorAll('.btn, .nav-links a').forEach(element => {
    element.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
        }
    });
});

// Google Analytics placeholder (add your actual tracking code here)
window.addEventListener('pageview', function() {
    // Analytics code would go here
});

// Service card descriptions (expandable on mobile)
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('click', function() {
        if (window.innerWidth <= 768) {
            this.classList.toggle('expanded');
        }
    });
});
