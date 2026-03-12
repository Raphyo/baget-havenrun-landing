// Smooth scrolling for navigation links
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Demo modal functionality
function openDemoModal() {
    const modal = document.getElementById('demoModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeDemoModal() {
    const modal = document.getElementById('demoModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('demoModal');
    if (event.target === modal) {
        closeDemoModal();
    }
}

// Close modal on escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeDemoModal();
    }
});

// Handle demo form submission
function handleDemoSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // In a real implementation, this would send data to your backend
    console.log('Demo form submitted:', data);
    
    // Show success message
    alert('Thank you! We\'ll be in touch within 24 hours to set up your demo and free trial.');
    
    // Close modal
    closeDemoModal();
    
    // Reset form
    event.target.reset();
}

// Animate elements on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.feature-card, .testimonial-card, .pricing-card, .step');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px'
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Navbar scroll effect
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Phone mockup notification animation
function animatePhoneNotification() {
    const notification = document.querySelector('.notification');
    
    if (notification) {
        // Initial state
        notification.style.transform = 'translateY(20px)';
        notification.style.opacity = '0';
        
        // Animate in after delay
        setTimeout(() => {
            notification.style.transition = 'all 0.8s ease';
            notification.style.transform = 'translateY(0)';
            notification.style.opacity = '1';
        }, 1000);
    }
}

// Number counter animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.textContent.replace(/\D/g, ''));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        counter.textContent = counter.textContent.replace(/\d+/, target);
                        clearInterval(timer);
                    } else {
                        const value = Math.floor(current);
                        counter.textContent = counter.textContent.replace(/\d+/, value);
                    }
                }, 16);
                
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// Pricing card hover effects
function enhancePricingCards() {
    const pricingCards = document.querySelectorAll('.pricing-card');
    
    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Subtle scale and glow effect is handled by CSS
            // Could add additional JS effects here if needed
        });
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    animateOnScroll();
    handleNavbarScroll();
    animatePhoneNotification();
    animateCounters();
    enhancePricingCards();
    
    // Add smooth hover effects to buttons
    const buttons = document.querySelectorAll('.primary-btn, .secondary-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transition = 'all 0.3s ease';
        });
    });
});

// Handle navigation link clicks
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation for Stripe payment links
function addPaymentLinkLoading() {
    const paymentLinks = document.querySelectorAll('a[href*="stripe.com"]');
    
    paymentLinks.forEach(link => {
        link.addEventListener('click', function() {
            this.innerHTML = 'Loading...';
            this.style.opacity = '0.7';
            this.style.pointerEvents = 'none';
            
            // Re-enable after delay (in case user comes back)
            setTimeout(() => {
                this.innerHTML = this.dataset.originalText || 'Start Free Trial';
                this.style.opacity = '1';
                this.style.pointerEvents = 'auto';
            }, 3000);
        });
        
        // Store original text
        link.dataset.originalText = link.innerHTML;
    });
}

// Call after DOM loads
document.addEventListener('DOMContentLoaded', addPaymentLinkLoading);

// Simple analytics tracking (placeholder)
function trackEvent(action, category = 'engagement') {
    console.log(`Analytics: ${category} - ${action}`);
    // In production, this would send to your analytics service
}

// Track button clicks
document.addEventListener('click', function(e) {
    if (e.target.matches('.primary-btn')) {
        trackEvent('primary_button_click');
    }
    if (e.target.matches('.secondary-btn')) {
        trackEvent('secondary_button_click');
    }
    if (e.target.matches('a[href*="stripe.com"]')) {
        trackEvent('pricing_click', 'conversion');
    }
});

// Track scroll depth
let maxScrollDepth = 0;
window.addEventListener('scroll', () => {
    const scrollDepth = Math.round((window.scrollY + window.innerHeight) / document.body.scrollHeight * 100);
    if (scrollDepth > maxScrollDepth) {
        maxScrollDepth = scrollDepth;
        if (maxScrollDepth % 25 === 0) { // Track at 25%, 50%, 75%, 100%
            trackEvent(`scroll_${maxScrollDepth}percent`, 'engagement');
        }
    }
});

// Lazy load images (if any were added)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', lazyLoadImages);