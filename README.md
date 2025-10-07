# Practical 11: E-commerce Shopping Cart System

**Made by Hitansh Parikh - 23CS054**

## Problem Definition
Develop a complete e-commerce platform with shopping cart functionality, payment integration, inventory management, order processing, and customer account management. Implement advanced features like wishlist, product recommendations, and multi-vendor support.

## Features Implemented
- ✅ Product catalog with advanced filtering and search
- ✅ Shopping cart with persistent storage across sessions
- ✅ User authentication and customer account management
- ✅ Secure checkout process with multiple payment options
- ✅ Order management and tracking system
- ✅ Inventory management with stock alerts
- ✅ Product reviews and rating system
- ✅ Wishlist and favorites functionality
- ✅ Coupon and discount code system
- ✅ Multi-vendor marketplace capabilities
- ✅ Responsive design for mobile commerce
- ✅ Email notifications and order confirmations

## E-commerce Core Features
1. **Product Management** - Catalog, variants, pricing, inventory
2. **Shopping Cart** - Add/remove, quantity updates, persistence
3. **Checkout Process** - Guest/registered, shipping, payment
4. **Payment Gateway** - Multiple payment methods integration
5. **Order Management** - Processing, fulfillment, tracking
6. **Customer Accounts** - Registration, profiles, order history
7. **Admin Dashboard** - Sales analytics, inventory, customer management

## Product Features
- Multiple product images and gallery
- Product variants (size, color, material)
- Pricing tiers and bulk discounts
- Stock management and availability
- Product categories and tags
- Related and recommended products
- Product comparison functionality
- Recently viewed products

## Shopping Cart Functionality
- Persistent cart across browser sessions  
- Guest checkout capability
- Cart abandonment recovery
- Shipping calculator integration
- Tax calculation by location
- Coupon code application
- Cart sharing and save for later
- Mini cart and full cart views

## Payment Integration
- PayPal payment gateway
- Stripe credit card processing
- Cash on delivery option
- Bank transfer instructions
- Payment status tracking
- Refund and cancellation handling
- Secure payment data handling
- PCI compliance considerations

## Database Schema
- **products** - Product catalog and details
- **categories** - Product categorization
- **cart_items** - Shopping cart contents
- **orders** - Order information and status
- **order_items** - Individual order line items
- **customers** - Customer accounts and profiles
- **payments** - Payment transactions
- **inventory** - Stock management
- **coupons** - Discount codes and promotions
- **reviews** - Product reviews and ratings

## Technologies Used
- PHP 7.4+ (Server-side logic)
- MySQL 8.0+ (Database management)
- HTML5 (Product displays, forms)
- CSS3 (Responsive e-commerce design)
- JavaScript ES6+ (Cart interactions, AJAX)
- Bootstrap 5 (Mobile-first framework)
- jQuery (Enhanced interactions)
- PayPal SDK (Payment processing)
- PHPMailer (Email notifications)

## Security Measures
- Secure payment processing
- PCI DSS compliance guidelines
- SQL injection prevention
- XSS protection implementation
- CSRF token validation
- Secure session management
- Input validation and sanitization
- SSL/TLS encryption requirement

## Performance Features
- Product image optimization
- Database query optimization
- Caching for product catalogs
- CDN for static assets
- Lazy loading for product images
- Search index optimization
- Cart data compression
- Mobile performance optimization

## Browser Support
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- Mobile browsers (iOS Safari 13+, Android Browser 80+)