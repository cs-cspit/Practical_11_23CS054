// E-commerce Cart JavaScript - Made by Hitansh Parikh - 23CS054

// Global variables
let currentSection = 'home';
let products = [];
let categories = [];
let orders = [];
let cart = JSON.parse(localStorage.getItem('shopcart_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('shopcart_wishlist')) || [];
let recentlyViewed = JSON.parse(localStorage.getItem('shopcart_recent')) || [];
let currentFilter = 'all';
let currentSort = 'name';
let displayedProducts = 12;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadData();
    initializeApp();
});

// Load sample data
function loadData() {
    // Load products from data.js
    products = sampleProducts;
    categories = sampleCategories;
    orders = sampleOrders;
    
    console.log('Data loaded successfully');
    console.log(`Products: ${products.length}, Categories: ${categories.length}, Orders: ${orders.length}`);
}

// Initialize application
function initializeApp() {
    updateCartDisplay();
    updateWishlistDisplay();
    showSection('home');
    setupEventListeners();
    displayFeaturedProducts();
    displayCategoriesPreview();
    updateStats();
}

// Setup event listeners
function setupEventListeners() {
    // Global search
    const globalSearch = document.getElementById('globalSearch');
    if (globalSearch) {
        globalSearch.addEventListener('input', handleGlobalSearch);
    }
    
    // Navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('href').substring(1);
            showSection(section);
        });
    });
    
    // Checkout form validation
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            processPayment();
        });
    }
    
    // Card number formatting
    const cardNumber = document.getElementById('cardNumber');
    if (cardNumber) {
        cardNumber.addEventListener('input', formatCardNumber);
    }
    
    // Expiry date formatting
    const expiryDate = document.getElementById('expiryDate');
    if (expiryDate) {
        expiryDate.addEventListener('input', formatExpiryDate);
    }
}

// Show section
function showSection(sectionName) {
    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    document.querySelector(`[href="#${sectionName}"]`).classList.add('active');
    
    // Update sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(`${sectionName}Section`);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionName;
        
        // Load section-specific content
        switch(sectionName) {
            case 'products':
                displayProducts();
                break;
            case 'categories':
                displayCategories();
                break;
            case 'orders':
                displayOrders();
                break;
        }
    }
}

// Display featured products on home page
function displayFeaturedProducts() {
    const featuredContainer = document.getElementById('featuredProducts');
    if (!featuredContainer) return;
    
    const featuredProducts = products.filter(product => product.featured).slice(0, 6);
    
    featuredContainer.innerHTML = featuredProducts.map(product => `
        <div class="product-card fade-in">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-badge featured">Featured</div>
                <div class="product-actions">
                    <button class="product-action-btn" onclick="toggleWishlistItem(${product.id})" 
                            title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="product-action-btn" onclick="quickView(${product.id})" 
                            title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h5 class="product-title">${product.name}</h5>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-text">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    ${product.discount ? `<span class="discount">${product.discount}% OFF</span>` : ''}
                </div>
                <div class="product-buttons">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart me-1"></i>
                        Add to Cart
                    </button>
                    <button class="btn-buy-now" onclick="buyNow(${product.id})">
                        <i class="fas fa-bolt me-1"></i>
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Display categories preview
function displayCategoriesPreview() {
    const categoriesContainer = document.getElementById('categoriesPreview');
    if (!categoriesContainer) return;
    
    const previewCategories = categories.slice(0, 6);
    
    categoriesContainer.innerHTML = previewCategories.map(category => `
        <div class="category-card slide-in" onclick="filterProducts('${category.id}'); showSection('products');">
            <div class="category-icon">
                <i class="${category.icon}"></i>
            </div>
            <h5 class="category-name">${category.name}</h5>
            <p class="category-count">${category.count} Products</p>
        </div>
    `).join('');
}

// Display all products
function displayProducts() {
    const productsContainer = document.getElementById('productsGrid');
    if (!productsContainer) return;
    
    let filteredProducts = filterProductsByCategory(products, currentFilter);
    filteredProducts = sortProducts(filteredProducts, currentSort);
    
    const displayProducts = filteredProducts.slice(0, displayedProducts);
    
    productsContainer.innerHTML = displayProducts.map(product => `
        <div class="product-card bounce-in">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.discount ? `<div class="product-badge">${product.discount}% OFF</div>` : ''}
                <div class="product-actions">
                    <button class="product-action-btn" onclick="toggleWishlistItem(${product.id})" 
                            title="Add to Wishlist">
                        <i class="fas fa-heart ${isInWishlist(product.id) ? 'text-danger' : ''}"></i>
                    </button>
                    <button class="product-action-btn" onclick="quickView(${product.id})" 
                            title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="product-action-btn" onclick="compareProduct(${product.id})" 
                            title="Compare">
                        <i class="fas fa-balance-scale"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h5 class="product-title">${product.name}</h5>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-text">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    ${product.discount ? `<span class="discount">${product.discount}% OFF</span>` : ''}
                </div>
                <div class="product-buttons">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart me-1"></i>
                        Add to Cart
                    </button>
                    <button class="btn-buy-now" onclick="buyNow(${product.id})">
                        <i class="fas fa-bolt me-1"></i>
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Update load more button
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        if (displayedProducts >= filteredProducts.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'block';
        }
    }
}

// Display categories
function displayCategories() {
    const categoriesContainer = document.getElementById('categoriesGrid');
    if (!categoriesContainer) return;
    
    categoriesContainer.innerHTML = categories.map(category => `
        <div class="category-card fade-in" onclick="filterProducts('${category.id}'); showSection('products');">
            <div class="category-icon">
                <i class="${category.icon}"></i>
            </div>
            <h5 class="category-name">${category.name}</h5>
            <p class="category-count">${category.count} Products Available</p>
            <div class="category-description">${category.description}</div>
        </div>
    `).join('');
}

// Display orders
function displayOrders() {
    const ordersContainer = document.getElementById('ordersContainer');
    if (!ordersContainer) return;
    
    if (orders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="text-center py-5">
                <i class="fas fa-receipt fa-4x text-muted mb-3"></i>
                <h4>No Orders Yet</h4>
                <p class="text-muted">Start shopping to see your orders here</p>
                <button class="btn btn-primary" onclick="showSection('products')">
                    <i class="fas fa-shopping-bag me-2"></i>
                    Start Shopping
                </button>
            </div>
        `;
        return;
    }
    
    ordersContainer.innerHTML = orders.map(order => `
        <div class="order-card slide-in">
            <div class="order-header">
                <div>
                    <div class="order-id">Order #${order.id}</div>
                    <div class="order-date">${new Date(order.date).toLocaleDateString()}</div>
                </div>
                <div class="order-status ${order.status.toLowerCase()}">${order.status}</div>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="order-item-details">
                            <div class="order-item-name">${item.name}</div>
                            <div class="order-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div class="order-footer">
                <div class="order-date">Ordered on ${new Date(order.date).toLocaleDateString()}</div>
                <div class="order-total">Total: $${order.total.toFixed(2)}</div>
            </div>
        </div>
    `).join('');
}

// Filter products by category
function filterProducts(category) {
    currentFilter = category;
    displayedProducts = 12;
    
    // Update active filter tab
    document.querySelectorAll('.filter-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelector(`[data-category="${category}"]`).classList.add('active');
    
    displayProducts();
}

// Sort products
function sortProducts() {
    const sortSelect = document.getElementById('sortProducts');
    if (sortSelect) {
        currentSort = sortSelect.value;
        displayProducts();
    }
}

// Load more products
function loadMoreProducts() {
    displayedProducts += 12;
    displayProducts();
}

// Filter products by category helper
function filterProductsByCategory(products, category) {
    if (category === 'all') return products;
    return products.filter(product => product.category.toLowerCase() === category.toLowerCase());
}

// Sort products helper
function sortProducts(products, sortBy) {
    switch(sortBy) {
        case 'price-low':
            return products.sort((a, b) => a.price - b.price);
        case 'price-high':
            return products.sort((a, b) => b.price - a.price);
        case 'rating':
            return products.sort((a, b) => b.rating - a.rating);
        case 'newest':
            return products.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
        default:
            return products.sort((a, b) => a.name.localeCompare(b.name));
    }
}

// Generate star rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt star"></i>';
    }
    
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star star empty"></i>';
    }
    
    return stars;
}

// Add to cart functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartDisplay();
    addToRecentlyViewed(product);
    showToast('Product added to cart!', 'success');
    
    // Add animation effect
    const button = event.target;
    button.classList.add('btn-success');
    button.innerHTML = '<i class="fas fa-check me-1"></i> Added!';
    
    setTimeout(() => {
        button.classList.remove('btn-success');
        button.innerHTML = '<i class="fas fa-shopping-cart me-1"></i> Add to Cart';
    }, 1500);
}

// Buy now functionality
function buyNow(productId) {
    addToCart(productId);
    setTimeout(() => {
        proceedToCheckout();
    }, 500);
}

// Update cart display
function updateCartDisplay() {
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const cartItems = document.getElementById('cartItems');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (cartCount) {
        cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotal) {
        cartTotal.textContent = `$${total.toFixed(2)}`;
    }
    
    if (cartItems) {
        if (cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart fa-3x text-muted"></i>
                    <p>Your cart is empty</p>
                </div>
            `;
        } else {
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="item-image">
                    <div class="item-details">
                        <div class="item-name">${item.name}</div>
                        <div class="item-price">$${item.price.toFixed(2)}</div>
                        <div class="item-quantity">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity-display">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                    </div>
                    <i class="fas fa-trash remove-item" onclick="removeFromCart(${item.id})"></i>
                </div>
            `).join('');
        }
    }
    
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    saveCart();
    updateCartDisplay();
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartDisplay();
    showToast('Item removed from cart', 'info');
}

// Clear cart
function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveCart();
        updateCartDisplay();
        showToast('Cart cleared', 'info');
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('shopcart_cart', JSON.stringify(cart));
}

// Wishlist functionality
function toggleWishlist() {
    const wishlistWidget = document.getElementById('wishlistWidget');
    if (wishlistWidget.style.display === 'none' || !wishlistWidget.style.display) {
        wishlistWidget.style.display = 'block';
        updateWishlistDisplay();
    } else {
        wishlistWidget.style.display = 'none';
    }
}

// Toggle wishlist item
function toggleWishlistItem(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingIndex = wishlist.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        showToast('Removed from wishlist', 'info');
    } else {
        wishlist.push({
            id: productId,
            name: product.name,
            price: product.price,
            image: product.image
        });
        showToast('Added to wishlist!', 'success');
    }
    
    saveWishlist();
    updateWishlistDisplay();
    
    // Update heart icon
    const heartIcon = event.target;
    if (heartIcon.classList.contains('fa-heart')) {
        heartIcon.classList.toggle('text-danger');
    }
}

// Check if item is in wishlist
function isInWishlist(productId) {
    return wishlist.some(item => item.id === productId);
}

// Update wishlist display
function updateWishlistDisplay() {
    const wishlistCount = document.getElementById('wishlistCount');
    const wishlistCountText = document.getElementById('wishlistCountText');
    const wishlistItems = document.getElementById('wishlistItems');
    
    if (wishlistCount) {
        wishlistCount.textContent = wishlist.length;
    }
    
    if (wishlistCountText) {
        wishlistCountText.textContent = `${wishlist.length} items`;
    }
    
    if (wishlistItems) {
        if (wishlist.length === 0) {
            wishlistItems.innerHTML = `
                <div class="empty-wishlist">
                    <i class="fas fa-heart fa-3x text-muted"></i>
                    <p>Your wishlist is empty</p>
                </div>
            `;
        } else {
            wishlistItems.innerHTML = wishlist.map(item => `
                <div class="wishlist-item">
                    <img src="${item.image}" alt="${item.name}" class="item-image">
                    <div class="item-details">
                        <div class="item-name">${item.name}</div>
                        <div class="item-price">$${item.price.toFixed(2)}</div>
                    </div>
                    <div class="wishlist-actions">
                        <button class="btn btn-sm btn-primary" onclick="addToCart(${item.id})">
                            <i class="fas fa-cart-plus"></i>
                        </button>
                        <i class="fas fa-trash remove-item" onclick="toggleWishlistItem(${item.id})"></i>
                    </div>
                </div>
            `).join('');
        }
    }
}

// Save wishlist to localStorage
function saveWishlist() {
    localStorage.setItem('shopcart_wishlist', JSON.stringify(wishlist));
}

// Recently viewed functionality
function addToRecentlyViewed(product) {
    // Remove if already exists
    recentlyViewed = recentlyViewed.filter(item => item.id !== product.id);
    
    // Add to beginning
    recentlyViewed.unshift({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image
    });
    
    // Keep only last 10 items
    recentlyViewed = recentlyViewed.slice(0, 10);
    
    saveRecentlyViewed();
    updateRecentlyViewedDisplay();
}

// Update recently viewed display
function updateRecentlyViewedDisplay() {
    const recentItems = document.getElementById('recentItems');
    if (!recentItems) return;
    
    if (recentlyViewed.length === 0) {
        recentItems.innerHTML = `
            <div class="text-center py-3">
                <p class="text-muted">No recent items</p>
            </div>
        `;
    } else {
        recentItems.innerHTML = recentlyViewed.slice(0, 5).map(item => `
            <div class="recent-item" onclick="quickView(${item.id})">
                <img src="${item.image}" alt="${item.name}" class="item-image">
                <div class="item-details">
                    <div class="item-name">${item.name}</div>
                    <div class="item-price">$${item.price.toFixed(2)}</div>
                </div>
            </div>
        `).join('');
    }
}

// Save recently viewed to localStorage
function saveRecentlyViewed() {
    localStorage.setItem('shopcart_recent', JSON.stringify(recentlyViewed));
}

// Quick view functionality
function quickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    addToRecentlyViewed(product);
    
    const modal = document.getElementById('productModal');
    const modalTitle = document.getElementById('productModalTitle');
    const modalBody = document.getElementById('productModalBody');
    
    modalTitle.textContent = product.name;
    modalBody.innerHTML = `
        <div class="row">
            <div class="col-md-6">
                <img src="${product.image}" alt="${product.name}" class="product-modal-image">
            </div>
            <div class="col-md-6">
                <div class="product-category text-uppercase fw-bold text-primary">${product.category}</div>
                <h4 class="mt-2 mb-3">${product.name}</h4>
                <div class="product-rating mb-3">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="ms-2">(${product.reviews} reviews)</span>
                </div>
                <div class="product-price mb-3">
                    <span class="fs-3 fw-bold text-success">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="fs-5 text-muted text-decoration-line-through ms-2">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    ${product.discount ? `<span class="badge bg-danger ms-2">${product.discount}% OFF</span>` : ''}
                </div>
                <div class="product-description mb-4">
                    <p>${product.description || 'High-quality product with excellent features and reliability.'}</p>
                </div>
                <div class="product-details mb-4">
                    <h6>Product Details:</h6>
                    <ul class="list-unstyled">
                        <li><strong>Brand:</strong> ${product.brand || 'Premium Brand'}</li>
                        <li><strong>Availability:</strong> <span class="text-success">In Stock</span></li>
                        <li><strong>SKU:</strong> ${product.sku || `SKU${product.id}`}</li>
                        <li><strong>Category:</strong> ${product.category}</li>
                    </ul>
                </div>
                <div class="d-grid gap-2">
                    <button class="btn btn-primary btn-lg" onclick="addToCart(${product.id}); bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();">
                        <i class="fas fa-shopping-cart me-2"></i>
                        Add to Cart
                    </button>
                    <button class="btn btn-success btn-lg" onclick="buyNow(${product.id}); bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();">
                        <i class="fas fa-bolt me-2"></i>
                        Buy Now
                    </button>
                    <button class="btn btn-outline-danger" onclick="toggleWishlistItem(${product.id})">
                        <i class="fas fa-heart me-2"></i>
                        ${isInWishlist(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    </button>
                </div>
            </div>
        </div>
    `;
    
    const bootstrapModal = new bootstrap.Modal(modal);
    bootstrapModal.show();
}

// Compare product functionality
function compareProduct(productId) {
    showToast('Compare feature coming soon!', 'info');
}

// Checkout functionality
function proceedToCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'warning');
        return;
    }
    
    updateCheckoutDisplay();
    const checkoutModal = new bootstrap.Modal(document.getElementById('checkoutModal'));
    checkoutModal.show();
}

// Update checkout display
function updateCheckoutDisplay() {
    const checkoutItems = document.getElementById('checkoutItems');
    const checkoutSubtotal = document.getElementById('checkoutSubtotal');
    const checkoutShipping = document.getElementById('checkoutShipping');
    const checkoutTax = document.getElementById('checkoutTax');
    const checkoutTotal = document.getElementById('checkoutTotal');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 50 ? 0 : 9.99;
    const tax = subtotal * 0.08; // 8% tax
    const total = subtotal + shipping + tax;
    
    if (checkoutItems) {
        checkoutItems.innerHTML = cart.map(item => `
            <div class="summary-item">
                <div>
                    <div class="fw-bold">${item.name}</div>
                    <div class="text-muted">Qty: ${item.quantity}</div>
                </div>
                <div class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
        `).join('');
    }
    
    if (checkoutSubtotal) checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (checkoutShipping) checkoutShipping.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    if (checkoutTax) checkoutTax.textContent = `$${tax.toFixed(2)}`;
    if (checkoutTotal) checkoutTotal.textContent = `$${total.toFixed(2)}`;
}

// Process payment
function processPayment() {
    const form = document.getElementById('checkoutForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Simulate payment processing
    const submitBtn = event.target;
    const originalText = submitBtn.innerHTML;
    
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';
    
    setTimeout(() => {
        // Create order
        const newOrder = {
            id: Date.now(),
            date: new Date().toISOString(),
            status: 'Processing',
            items: cart.map(item => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: item.image
            })),
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 9.99 + (cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.08)
        };
        
        orders.unshift(newOrder);
        
        // Clear cart
        cart = [];
        saveCart();
        updateCartDisplay();
        
        // Close modal
        bootstrap.Modal.getInstance(document.getElementById('checkoutModal')).hide();
        
        // Show success message
        showToast('Order placed successfully! Thank you for your purchase.', 'success');
        
        // Reset form
        form.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Show orders section
        setTimeout(() => {
            showSection('orders');
        }, 1000);
        
    }, 2000);
}

// Format card number
function formatCardNumber(e) {
    let value = e.target.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ');
    if (formattedValue) {
        e.target.value = formattedValue;
    }
}

// Format expiry date
function formatExpiryDate(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
}

// Global search functionality
function handleGlobalSearch(e) {
    const query = e.target.value.toLowerCase();
    
    if (query.length < 2) {
        if (currentSection === 'products') {
            displayProducts();
        }
        return;
    }
    
    const searchResults = products.filter(product => 
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        (product.description && product.description.toLowerCase().includes(query))
    );
    
    if (currentSection !== 'products') {
        showSection('products');
    }
    
    displaySearchResults(searchResults, query);
}

// Display search results
function displaySearchResults(results, query) {
    const productsContainer = document.getElementById('productsGrid');
    if (!productsContainer) return;
    
    if (results.length === 0) {
        productsContainer.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="fas fa-search fa-4x text-muted mb-3"></i>
                <h4>No results found for "${query}"</h4>
                <p class="text-muted">Try different keywords or browse our categories</p>
                <button class="btn btn-primary" onclick="document.getElementById('globalSearch').value=''; displayProducts();">
                    <i class="fas fa-th me-2"></i>
                    Show All Products
                </button>
            </div>
        `;
        return;
    }
    
    productsContainer.innerHTML = results.map(product => `
        <div class="product-card fade-in">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${product.discount ? `<div class="product-badge">${product.discount}% OFF</div>` : ''}
                <div class="product-actions">
                    <button class="product-action-btn" onclick="toggleWishlistItem(${product.id})" 
                            title="Add to Wishlist">
                        <i class="fas fa-heart ${isInWishlist(product.id) ? 'text-danger' : ''}"></i>
                    </button>
                    <button class="product-action-btn" onclick="quickView(${product.id})" 
                            title="Quick View">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h5 class="product-title">${product.name}</h5>
                <div class="product-rating">
                    <div class="stars">${generateStars(product.rating)}</div>
                    <span class="rating-text">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    ${product.discount ? `<span class="discount">${product.discount}% OFF</span>` : ''}
                </div>
                <div class="product-buttons">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart me-1"></i>
                        Add to Cart
                    </button>
                    <button class="btn-buy-now" onclick="buyNow(${product.id})">
                        <i class="fas fa-bolt me-1"></i>
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Show featured products
function showFeaturedProducts() {
    showSection('products');
    setTimeout(() => {
        const featuredProducts = products.filter(product => product.featured);
        displaySearchResults(featuredProducts, 'featured products');
    }, 300);
}

// Update stats
function updateStats() {
    const totalProducts = document.getElementById('totalProducts');
    const totalCategories = document.getElementById('totalCategories');
    const totalCustomers = document.getElementById('totalCustomers');
    const totalOrders = document.getElementById('totalOrders');
    
    if (totalProducts) totalProducts.textContent = `${products.length}+`;
    if (totalCategories) totalCategories.textContent = categories.length;
    if (totalCustomers) totalCustomers.textContent = '5K+';
    if (totalOrders) totalOrders.textContent = '10K+';
}

// Show toast notification
function showToast(message, type = 'info') {
    const toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) return;
    
    const toastId = 'toast-' + Date.now();
    const toastHtml = `
        <div class="toast toast-${type}" role="alert" id="${toastId}">
            <div class="toast-header">
                <i class="fas fa-${getToastIcon(type)} me-2"></i>
                <strong class="me-auto">ShopCart Pro</strong>
                <small>now</small>
                <button type="button" class="btn-close" data-bs-dismiss="toast"></button>
            </div>
            <div class="toast-body">
                ${message}
            </div>
        </div>
    `;
    
    toastContainer.insertAdjacentHTML('beforeend', toastHtml);
    
    const toastElement = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastElement);
    toast.show();
    
    // Remove toast element after it's hidden
    toastElement.addEventListener('hidden.bs.toast', () => {
        toastElement.remove();
    });
}

// Get toast icon based on type
function getToastIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'warning': return 'exclamation-triangle';
        case 'error': return 'times-circle';
        default: return 'info-circle';
    }
}

// Toggle cart widget visibility
function toggleCart() {
    const cartWidget = document.getElementById('cartWidget');
    if (cartWidget.style.display === 'none' || !cartWidget.style.display) {
        cartWidget.style.display = 'block';
        updateCartDisplay();
    } else {
        cartWidget.style.display = 'none';
    }
}

// Initialize recently viewed display
setTimeout(() => {
    updateRecentlyViewedDisplay();
}, 1000);

console.log('ShopCart Pro E-commerce system initialized successfully!');
console.log('Made by Hitansh Parikh - 23CS054');