// Simple JavaScript for basic functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Labooboo Trading website loaded successfully!');
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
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

    // Add animation to feature cards on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Simulate real-time price updates
    updateMarketPrices();
    setInterval(updateMarketPrices, 5000); // Update every 5 seconds
});

// Button click handlers
function startTrading() {
    alert('Welcome to Labooboo Trading! In a real implementation, this would redirect to the trading platform or account creation.');
    console.log('Start Trading button clicked');
}

function learnMore() {
    // Smooth scroll to features section
    const featuresSection = document.getElementById('products');
    if (featuresSection) {
        featuresSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    console.log('Learn More button clicked');
}

function signUp() {
    alert('Sign up functionality would be implemented here. This would typically redirect to a registration form or integrate with Shopify customer accounts.');
    console.log('Sign Up button clicked');
}

// Simulate market price updates
function updateMarketPrices() {
    const marketItems = document.querySelectorAll('.market-item');
    
    marketItems.forEach(item => {
        const priceElement = item.querySelector('.price');
        const changeElement = item.querySelector('.change');
        
        if (priceElement && changeElement) {
            // Generate random price change (-2% to +2%)
            const changePercent = (Math.random() - 0.5) * 4;
            const currentPrice = parseFloat(priceElement.textContent.replace(/[$,]/g, ''));
            const newPrice = currentPrice * (1 + changePercent / 100);
            
            // Update price
            const symbol = priceElement.textContent.includes('$') ? '$' : '';
            priceElement.textContent = symbol + newPrice.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });
            
            // Update change indicator
            const changeText = (changePercent >= 0 ? '+' : '') + changePercent.toFixed(1) + '%';
            changeElement.textContent = changeText;
            
            // Update styling
            changeElement.className = 'change ' + (changePercent >= 0 ? 'positive' : 'negative');
            
            // Add flash effect
            priceElement.style.transition = 'background-color 0.3s ease';
            priceElement.style.backgroundColor = changePercent >= 0 ? '#dcfce7' : '#fecaca';
            setTimeout(() => {
                priceElement.style.backgroundColor = 'transparent';
            }, 300);
        }
    });
    
    console.log('Market prices updated');
}

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.backgroundColor = '#fff';
        header.style.backdropFilter = 'none';
    }
});

// Mobile menu toggle (for future enhancement)
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('mobile-active');
}

// Shopify integration placeholder functions
const ShopifyIntegration = {
    // Initialize Shopify connection
    init: function() {
        console.log('Shopify integration initialized');
        // This would contain actual Shopify API setup
    },
    
    // Get products from Shopify
    getProducts: async function() {
        console.log('Fetching products from Shopify...');
        // Placeholder for Shopify API call
        return [];
    },
    
    // Add to cart functionality
    addToCart: function(productId, quantity = 1) {
        console.log(`Adding product ${productId} to cart (quantity: ${quantity})`);
        // Placeholder for Shopify cart functionality
    },
    
    // Customer account functions
    createCustomer: function(customerData) {
        console.log('Creating customer account:', customerData);
        // Placeholder for Shopify customer creation
    }
};

// Initialize Shopify integration when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    ShopifyIntegration.init();
});

// Analytics placeholder
function trackEvent(eventName, data = {}) {
    console.log('Tracking event:', eventName, data);
    // This would integrate with analytics platforms
}

// Track button clicks
document.addEventListener('click', function(e) {
    if (e.target.matches('.primary-btn, .secondary-btn, .cta-button')) {
        const buttonText = e.target.textContent.trim();
        trackEvent('button_click', { button: buttonText });
    }
});
