// E-commerce Sample Data - Made by Hitansh Parikh - 23CS054

// Sample Products Data
const sampleProducts = [
    // Electronics
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        category: "Electronics",
        price: 79.99,
        originalPrice: 99.99,
        discount: 20,
        rating: 4.5,
        reviews: 324,
        image: "https://via.placeholder.com/300x200/667eea/ffffff?text=Headphones",
        featured: true,
        brand: "TechSound",
        sku: "TS-WBH-001",
        description: "Premium wireless headphones with noise cancellation and 30-hour battery life.",
        dateAdded: "2024-01-15"
    },
    {
        id: 2,
        name: "Smartphone 128GB",
        category: "Electronics",
        price: 599.99,
        originalPrice: 699.99,
        discount: 15,
        rating: 4.7,
        reviews: 856,
        image: "https://via.placeholder.com/300x200/764ba2/ffffff?text=Smartphone",
        featured: true,
        brand: "TechMobile",
        sku: "TM-SP-128",
        description: "Latest smartphone with advanced camera system and all-day battery.",
        dateAdded: "2024-01-20"
    },
    {
        id: 3,
        name: "Laptop 15.6 inch",
        category: "Electronics",
        price: 899.99,
        originalPrice: 1099.99,
        discount: 18,
        rating: 4.6,
        reviews: 445,
        image: "https://via.placeholder.com/300x200/f093fb/ffffff?text=Laptop",
        featured: false,
        brand: "CompuTech",
        sku: "CT-LP-156",
        description: "High-performance laptop perfect for work and gaming.",
        dateAdded: "2024-01-25"
    },
    {
        id: 4,
        name: "Wireless Mouse",
        category: "Electronics",
        price: 29.99,
        originalPrice: 39.99,
        discount: 25,
        rating: 4.3,
        reviews: 267,
        image: "https://via.placeholder.com/300x200/4facfe/ffffff?text=Mouse",
        featured: false,
        brand: "ClickTech",
        sku: "CT-WM-001",
        description: "Ergonomic wireless mouse with precision tracking.",
        dateAdded: "2024-02-01"
    },
    {
        id: 5,
        name: "4K Webcam",
        category: "Electronics",
        price: 149.99,
        rating: 4.4,
        reviews: 189,
        image: "https://via.placeholder.com/300x200/667eea/ffffff?text=Webcam",
        featured: false,
        brand: "StreamCam",
        sku: "SC-4K-001",
        description: "Ultra HD webcam perfect for streaming and video calls.",
        dateAdded: "2024-02-05"
    },
    {
        id: 6,
        name: "Gaming Keyboard",
        category: "Electronics",
        price: 129.99,
        originalPrice: 159.99,
        discount: 19,
        rating: 4.8,
        reviews: 523,
        image: "https://via.placeholder.com/300x200/764ba2/ffffff?text=Keyboard",
        featured: true,
        brand: "GameTech",
        sku: "GT-GK-001",
        description: "Mechanical gaming keyboard with RGB lighting.",
        dateAdded: "2024-02-10"
    },

    // Clothing
    {
        id: 7,
        name: "Cotton T-Shirt",
        category: "Clothing",
        price: 24.99,
        originalPrice: 34.99,
        discount: 29,
        rating: 4.2,
        reviews: 412,
        image: "https://via.placeholder.com/300x200/f5576c/ffffff?text=T-Shirt",
        featured: false,
        brand: "ComfortWear",
        sku: "CW-CT-001",
        description: "100% cotton comfortable t-shirt available in multiple colors.",
        dateAdded: "2024-01-18"
    },
    {
        id: 8,
        name: "Denim Jeans",
        category: "Clothing",
        price: 59.99,
        originalPrice: 79.99,
        discount: 25,
        rating: 4.5,
        reviews: 678,
        image: "https://via.placeholder.com/300x200/00f2fe/ffffff?text=Jeans",
        featured: true,
        brand: "DenimCo",
        sku: "DC-DJ-001",
        description: "Premium denim jeans with perfect fit and comfort.",
        dateAdded: "2024-01-22"
    },
    {
        id: 9,
        name: "Hoodie Sweatshirt",
        category: "Clothing",
        price: 49.99,
        rating: 4.6,
        reviews: 334,
        image: "https://via.placeholder.com/300x200/667eea/ffffff?text=Hoodie",
        featured: false,
        brand: "CozyWear",
        sku: "CZ-HS-001",
        description: "Soft and warm hoodie perfect for casual wear.",
        dateAdded: "2024-02-03"
    },
    {
        id: 10,
        name: "Running Shoes",
        category: "Clothing",
        price: 89.99,
        originalPrice: 119.99,
        discount: 25,
        rating: 4.7,
        reviews: 567,
        image: "https://via.placeholder.com/300x200/764ba2/ffffff?text=Shoes",
        featured: true,
        brand: "RunFast",
        sku: "RF-RS-001",
        description: "Lightweight running shoes with superior comfort and support.",
        dateAdded: "2024-02-08"
    },

    // Books
    {
        id: 11,
        name: "JavaScript Programming Guide",
        category: "Books",
        price: 39.99,
        originalPrice: 49.99,
        discount: 20,
        rating: 4.8,
        reviews: 245,
        image: "https://via.placeholder.com/300x200/f093fb/ffffff?text=JS+Book",
        featured: false,
        brand: "TechBooks",
        sku: "TB-JS-001",
        description: "Complete guide to modern JavaScript programming.",
        dateAdded: "2024-01-30"
    },
    {
        id: 12,
        name: "Web Development Handbook",
        category: "Books",
        price: 44.99,
        rating: 4.6,
        reviews: 187,
        image: "https://via.placeholder.com/300x200/4facfe/ffffff?text=Web+Book",
        featured: false,
        brand: "CodePress",
        sku: "CP-WD-001",
        description: "Comprehensive handbook covering all aspects of web development.",
        dateAdded: "2024-02-12"
    },
    {
        id: 13,
        name: "Data Structures & Algorithms",
        category: "Books",
        price: 54.99,
        originalPrice: 69.99,
        discount: 21,
        rating: 4.9,
        reviews: 423,
        image: "https://via.placeholder.com/300x200/667eea/ffffff?text=DSA+Book",
        featured: true,
        brand: "AlgoBooks",
        sku: "AB-DSA-001",
        description: "Master data structures and algorithms with practical examples.",
        dateAdded: "2024-02-15"
    },

    // Home & Garden
    {
        id: 14,
        name: "Indoor Plant Pot",
        category: "Home",
        price: 19.99,
        originalPrice: 29.99,
        discount: 33,
        rating: 4.3,
        reviews: 156,
        image: "https://via.placeholder.com/300x200/764ba2/ffffff?text=Plant+Pot",
        featured: false,
        brand: "GreenHome",
        sku: "GH-PP-001",
        description: "Stylish ceramic pot perfect for indoor plants.",
        dateAdded: "2024-01-28"
    },
    {
        id: 15,
        name: "LED Desk Lamp",
        category: "Home",
        price: 34.99,
        rating: 4.4,
        reviews: 289,
        image: "https://via.placeholder.com/300x200/f5576c/ffffff?text=Desk+Lamp",
        featured: false,
        brand: "BrightLight",
        sku: "BL-DL-001",
        description: "Adjustable LED desk lamp with multiple brightness levels.",
        dateAdded: "2024-02-06"
    },
    {
        id: 16,
        name: "Coffee Maker",
        category: "Home",
        price: 79.99,
        originalPrice: 99.99,
        discount: 20,
        rating: 4.5,
        reviews: 367,
        image: "https://via.placeholder.com/300x200/00f2fe/ffffff?text=Coffee+Maker",
        featured: false,
        brand: "BrewMaster",
        sku: "BM-CM-001",
        description: "Automatic coffee maker with programmable timer.",
        dateAdded: "2024-02-18"
    },
    {
        id: 17,
        name: "Throw Pillow Set",
        category: "Home",
        price: 29.99,
        originalPrice: 39.99,
        discount: 25,
        rating: 4.2,
        reviews: 223,
        image: "https://via.placeholder.com/300x200/667eea/ffffff?text=Pillows",
        featured: false,
        brand: "CozyHome",
        sku: "CH-TP-001",
        description: "Set of 2 decorative throw pillows in various colors.",
        dateAdded: "2024-02-20"
    },
    {
        id: 18,
        name: "Wall Clock",
        category: "Home",
        price: 24.99,
        rating: 4.1,
        reviews: 134,
        image: "https://via.placeholder.com/300x200/764ba2/ffffff?text=Wall+Clock",
        featured: false,
        brand: "TimeStyle",
        sku: "TS-WC-001",
        description: "Modern wall clock with silent movement.",
        dateAdded: "2024-02-22"
    },

    // Additional Electronics
    {
        id: 19,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 49.99,
        originalPrice: 69.99,
        discount: 29,
        rating: 4.4,
        reviews: 298,
        image: "https://via.placeholder.com/300x200/f093fb/ffffff?text=Speaker",
        featured: true,
        brand: "SoundWave",
        sku: "SW-BS-001",
        description: "Portable Bluetooth speaker with rich bass and clear sound.",
        dateAdded: "2024-02-25"
    },
    {
        id: 20,
        name: "Tablet 10 inch",
        category: "Electronics",
        price: 299.99,
        originalPrice: 399.99,
        discount: 25,
        rating: 4.6,
        reviews: 445,
        image: "https://via.placeholder.com/300x200/4facfe/ffffff?text=Tablet",
        featured: false,
        brand: "TabTech",
        sku: "TT-TB-10",
        description: "High-resolution tablet perfect for work and entertainment.",
        dateAdded: "2024-02-28"
    }
];

// Sample Categories Data
const sampleCategories = [
    {
        id: "electronics",
        name: "Electronics",
        icon: "fas fa-laptop",
        count: 8,
        description: "Latest gadgets and electronic devices for modern living"
    },
    {
        id: "clothing",
        name: "Clothing",
        icon: "fas fa-tshirt",
        count: 4,
        description: "Fashionable clothing and accessories for all occasions"
    },
    {
        id: "books",
        name: "Books",
        icon: "fas fa-book",
        count: 3,
        description: "Educational and recreational books for all interests"
    },
    {
        id: "home",
        name: "Home & Garden",
        icon: "fas fa-home",
        count: 5,
        description: "Everything you need to make your house a home"
    },
    {
        id: "sports",
        name: "Sports & Outdoors",
        icon: "fas fa-football-ball",
        count: 12,
        description: "Sports equipment and outdoor gear for active lifestyle"
    },
    {
        id: "beauty",
        name: "Beauty & Health",
        icon: "fas fa-heart",
        count: 18,
        description: "Beauty products and health essentials for wellbeing"
    },
    {
        id: "toys",
        name: "Toys & Games",
        icon: "fas fa-gamepad",
        count: 25,
        description: "Fun toys and games for kids and adults"
    },
    {
        id: "automotive",
        name: "Automotive",
        icon: "fas fa-car",
        count: 15,
        description: "Car accessories and automotive parts"
    },
    {
        id: "jewelry",
        name: "Jewelry",
        icon: "fas fa-gem",
        count: 22,
        description: "Elegant jewelry and accessories for special occasions"
    },
    {
        id: "music",
        name: "Music & Instruments",
        icon: "fas fa-music",
        count: 14,
        description: "Musical instruments and audio equipment"
    },
    {
        id: "office",
        name: "Office Supplies",
        icon: "fas fa-briefcase",
        count: 28,
        description: "Essential office supplies and stationery"
    },
    {
        id: "food",
        name: "Food & Beverages",
        icon: "fas fa-utensils",
        count: 35,
        description: "Gourmet food items and specialty beverages"
    }
];

// Sample Orders Data
const sampleOrders = [
    {
        id: 1001,
        date: "2024-02-20T10:30:00Z",
        status: "Delivered",
        items: [
            {
                id: 1,
                name: "Wireless Bluetooth Headphones",
                price: 79.99,
                quantity: 1,
                image: "https://via.placeholder.com/60x60/667eea/ffffff?text=HP"
            },
            {
                id: 4,
                name: "Wireless Mouse",
                price: 29.99,
                quantity: 2,
                image: "https://via.placeholder.com/60x60/4facfe/ffffff?text=MS"
            }
        ],
        total: 149.97
    },
    {
        id: 1002,
        date: "2024-02-18T15:45:00Z",
        status: "Shipped",
        items: [
            {
                id: 8,
                name: "Denim Jeans",
                price: 59.99,
                quantity: 1,
                image: "https://via.placeholder.com/60x60/00f2fe/ffffff?text=JN"
            },
            {
                id: 7,
                name: "Cotton T-Shirt",
                price: 24.99,
                quantity: 3,
                image: "https://via.placeholder.com/60x60/f5576c/ffffff?text=TS"
            }
        ],
        total: 134.96
    },
    {
        id: 1003,
        date: "2024-02-15T09:20:00Z",
        status: "Processing",
        items: [
            {
                id: 13,
                name: "Data Structures & Algorithms",
                price: 54.99,
                quantity: 1,
                image: "https://via.placeholder.com/60x60/667eea/ffffff?text=BK"
            },
            {
                id: 11,
                name: "JavaScript Programming Guide",
                price: 39.99,
                quantity: 1,
                image: "https://via.placeholder.com/60x60/f093fb/ffffff?text=JS"
            }
        ],
        total: 104.98
    },
    {
        id: 1004,
        date: "2024-02-12T14:15:00Z",
        status: "Delivered",
        items: [
            {
                id: 2,
                name: "Smartphone 128GB",
                price: 599.99,
                quantity: 1,
                image: "https://via.placeholder.com/60x60/764ba2/ffffff?text=PH"
            }
        ],
        total: 609.98
    },
    {
        id: 1005,
        date: "2024-02-10T11:30:00Z",
        status: "Delivered",
        items: [
            {
                id: 16,
                name: "Coffee Maker",
                price: 79.99,
                quantity: 1,
                image: "https://via.placeholder.com/60x60/00f2fe/ffffff?text=CM"
            },
            {
                id: 14,
                name: "Indoor Plant Pot",
                price: 19.99,
                quantity: 2,
                image: "https://via.placeholder.com/60x60/764ba2/ffffff?text=PP"
            }
        ],
        total: 129.97
    }
];

// Sample Customer Reviews
const sampleReviews = [
    {
        id: 1,
        productId: 1,
        customerName: "John D.",
        rating: 5,
        comment: "Amazing sound quality! Best headphones I've ever owned.",
        date: "2024-02-15"
    },
    {
        id: 2,
        productId: 2,
        customerName: "Sarah M.",
        rating: 4,
        comment: "Great phone with excellent camera. Battery life could be better.",
        date: "2024-02-18"
    },
    {
        id: 3,
        productId: 8,
        customerName: "Mike R.",
        rating: 5,
        comment: "Perfect fit and great quality denim. Highly recommended!",
        date: "2024-02-20"
    },
    {
        id: 4,
        productId: 13,
        customerName: "Emily K.",
        rating: 5,
        comment: "Excellent book for learning algorithms. Clear explanations and good examples.",
        date: "2024-02-22"
    }
];

// Sample Promotions/Deals
const samplePromotions = [
    {
        id: 1,
        title: "Electronics Sale",
        description: "Up to 30% off on all electronics",
        discountPercent: 30,
        category: "electronics",
        startDate: "2024-02-01",
        endDate: "2024-02-29",
        active: true
    },
    {
        id: 2,
        title: "Fashion Friday",
        description: "25% off on all clothing items",
        discountPercent: 25,
        category: "clothing",
        startDate: "2024-02-23",
        endDate: "2024-02-25",
        active: true
    },
    {
        id: 3,
        title: "Book Lovers Special",
        description: "Buy 2 get 1 free on all books",
        discountPercent: 33,
        category: "books",
        startDate: "2024-02-15",
        endDate: "2024-03-15",
        active: true
    }
];

// Sample Shipping Options
const shippingOptions = [
    {
        id: 1,
        name: "Standard Shipping",
        price: 9.99,
        estimatedDays: "5-7 business days",
        description: "Regular shipping for most orders"
    },
    {
        id: 2,
        name: "Express Shipping",
        price: 19.99,
        estimatedDays: "2-3 business days",
        description: "Faster delivery for urgent orders"
    },
    {
        id: 3,
        name: "Overnight Shipping",
        price: 39.99,
        estimatedDays: "1 business day",
        description: "Next day delivery available"
    },
    {
        id: 4,
        name: "Free Shipping",
        price: 0,
        estimatedDays: "7-10 business days",
        description: "Free shipping on orders over $50"
    }
];

// Sample Payment Methods
const paymentMethods = [
    {
        id: 1,
        name: "Credit Card",
        icon: "fas fa-credit-card",
        description: "Visa, MasterCard, American Express accepted"
    },
    {
        id: 2,
        name: "Debit Card",
        icon: "fas fa-credit-card",
        description: "Direct payment from your bank account"
    },
    {
        id: 3,
        name: "PayPal",
        icon: "fab fa-paypal",
        description: "Secure payment through PayPal"
    },
    {
        id: 4,
        name: "Apple Pay",
        icon: "fab fa-apple",
        description: "Quick payment with Apple Pay"
    },
    {
        id: 5,
        name: "Google Pay",
        icon: "fab fa-google",
        description: "Easy payment with Google Pay"
    }
];

// Sample FAQ Data
const sampleFAQ = [
    {
        id: 1,
        question: "What is your return policy?",
        answer: "We offer a 30-day return policy for unused items in original packaging."
    },
    {
        id: 2,
        question: "How long does shipping take?",
        answer: "Standard shipping takes 5-7 business days. Express options are available."
    },
    {
        id: 3,
        question: "Do you offer international shipping?",
        answer: "Yes, we ship to most countries worldwide. Shipping costs vary by location."
    },
    {
        id: 4,
        question: "How can I track my order?",
        answer: "You'll receive a tracking number via email once your order ships."
    },
    {
        id: 5,
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards, PayPal, Apple Pay, and Google Pay."
    }
];

// Export data for use in main script
console.log('Sample data loaded successfully!');
console.log(`Products: ${sampleProducts.length}`);
console.log(`Categories: ${sampleCategories.length}`);
console.log(`Orders: ${sampleOrders.length}`);
console.log('Made by Hitansh Parikh - 23CS054');