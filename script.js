// Sasa E-commerce JavaScript

// Global variables
let cart = [];
let currentPrice = 89.99;

// Price mapping for different sizes
const prices = {
    '30ml': 89.99,
    '50ml': 129.99,
    '100ml': 189.99
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadCart();
    updateCartDisplay();
});

function initializeApp() {
    // Add smooth scrolling to navigation links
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

    // Add scroll effect to navbar
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 1)';
        }
    });

    // Initialize size selector
    document.getElementById('sizeSelect').addEventListener('change', updatePrice);
    
    // Add animation to elements when they come into view
    observeElements();
}

function scrollToProduct() {
    document.getElementById('product').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function changeImage(src) {
    const mainImage = document.getElementById('mainImage');
    const newSrc = src.replace('w=100', 'w=600');
    
    mainImage.style.opacity = '0.5';
    setTimeout(() => {
        mainImage.src = newSrc;
        mainImage.style.opacity = '1';
    }, 200);

    // Update active thumbnail
    document.querySelectorAll('.thumbnail').forEach(thumb => {
        thumb.classList.remove('active');
    });
    event.target.classList.add('active');
}

function updatePrice() {
    const sizeSelect = document.getElementById('sizeSelect');
    const selectedSize = sizeSelect.value;
    currentPrice = prices[selectedSize];
    
    // Update price display with animation
    const priceElement = document.querySelector('.fs-2.fw-bold.text-primary');
    priceElement.style.transform = 'scale(0.9)';
    setTimeout(() => {
        priceElement.textContent = `$${currentPrice}`;
        priceElement.style.transform = 'scale(1)';
    }, 150);
}

function increaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    let currentValue = parseInt(quantityInput.value);
    quantityInput.value = currentValue + 1;
    
    // Add animation
    quantityInput.style.transform = 'scale(1.1)';
    setTimeout(() => {
        quantityInput.style.transform = 'scale(1)';
    }, 150);
}

function decreaseQuantity() {
    const quantityInput = document.getElementById('quantity');
    let currentValue = parseInt(quantityInput.value);
    if (currentValue > 1) {
        quantityInput.value = currentValue - 1;
        
        // Add animation
        quantityInput.style.transform = 'scale(1.1)';
        setTimeout(() => {
            quantityInput.style.transform = 'scale(1)';
        }, 150);
    }
}

function addToCart() {
    const sizeSelect = document.getElementById('sizeSelect');
    const quantityInput = document.getElementById('quantity');
    
    const item = {
        id: Date.now(),
        name: 'Sasa Eau de Parfum',
        size: sizeSelect.value,
        quantity: parseInt(quantityInput.value),
        price: currentPrice,
        image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=100'
    };

    cart.push(item);
    saveCart();
    updateCartDisplay();
    showAddToCartAnimation();
    
    // Show success message
    showNotification('Product added to cart!', 'success');
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCartDisplay();
    showNotification('Item removed from cart', 'info');
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center text-muted">Your cart is empty</p>';
        cartTotal.textContent = '0.00';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="d-flex align-items-center">
                    <img src="${item.image}" alt="${item.name}" class="me-3">
                    <div>
                        <h6 class="mb-1">${item.name}</h6>
                        <small class="text-muted">${item.size} - Qty: ${item.quantity}</small>
                    </div>
                </div>
                <div class="d-flex align-items-center">
                    <span class="fw-bold me-3">$${(item.price * item.quantity).toFixed(2)}</span>
                    <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');

        // Update total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toFixed(2);
    }
}

function showAddToCartAnimation() {
    const addButton = document.querySelector('button[onclick="addToCart()"]');
    const originalText = addButton.innerHTML;
    
    addButton.innerHTML = '<span class="loading"></span> Adding...';
    addButton.disabled = true;
    
    setTimeout(() => {
        addButton.innerHTML = '<i class="fas fa-check me-2"></i>Added!';
        setTimeout(() => {
            addButton.innerHTML = originalText;
            addButton.disabled = false;
        }, 1000);
    }, 800);
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type === 'success' ? 'success' : type === 'error' ? 'danger' : 'info'} position-fixed`;
    notification.style.cssText = `
        top: 100px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        animation: slideInRight 0.3s ease-out;
    `;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'} me-2"></i>
        ${message}
    `;

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function saveCart() {
    localStorage.setItem('sasaCart', JSON.stringify(cart));
}

function loadCart() {
    const savedCart = localStorage.getItem('sasaCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
}

function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, {
        threshold: 0.1
    });

    // Observe sections for animation
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Contact form handling
// Removed contact form functionality

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    // Press 'C' to open cart
    if (e.key.toLowerCase() === 'c' && !e.ctrlKey && !e.altKey) {
        const cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
        cartModal.show();
    }
    
    // Press 'Escape' to close modals
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal.show');
        modals.forEach(modal => {
            const modalInstance = bootstrap.Modal.getInstance(modal);
            if (modalInstance) {
                modalInstance.hide();
            }
        });
    }
});

// Add loading states for better UX
function addLoadingState(element, duration = 1000) {
    const originalContent = element.innerHTML;
    element.innerHTML = '<span class="loading"></span>';
    element.disabled = true;
    
    setTimeout(() => {
        element.innerHTML = originalContent;
        element.disabled = false;
    }, duration);
}

// Initialize tooltips if Bootstrap tooltips are needed
document.addEventListener('DOMContentLoaded', function() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});