// 50 Products across 5 categories
const products = [
    // Clothing (10 products)
    {
        id: 1,
        name: "Men's Casual Shirt",
        category: "clothing",
        price: 29.99,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Comfortable cotton casual shirt for men",
        featured: true
    },
    {
        id: 2,
        name: "Women's Summer Dress",
        category: "clothing",
        price: 45.99,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Light and breezy summer dress",
        featured: true
    },
    {
        id: 3,
        name: "Denim Jeans",
        category: "clothing",
        price: 59.99,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Classic denim jeans for everyday wear",
        featured: false
    },
    {
        id: 4,
        name: "Winter Jacket",
        category: "clothing",
        price: 89.99,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Warm and stylish winter jacket",
        featured: false
    },
    {
        id: 5,
        name: "Sports T-Shirt",
        category: "clothing",
        price: 24.99,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Moisture-wicking sports t-shirt",
        featured: false
    },
    {
        id: 6,
        name: "Formal Suit",
        category: "clothing",
        price: 199.99,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Premium quality formal suit",
        featured: true
    },
    {
        id: 7,
        name: "Casual Sneakers",
        category: "clothing",
        price: 69.99,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Comfortable everyday sneakers",
        featured: false
    },
    {
        id: 8,
        name: "Leather Handbag",
        category: "clothing",
        price: 129.99,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Genuine leather women's handbag",
        featured: true
    },
    {
        id: 9,
        name: "Kids Hoodie",
        category: "clothing",
        price: 34.99,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1519242220831-09410926fbff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Warm and cozy kids hoodie",
        featured: false
    },
    {
        id: 10,
        name: "Running Shoes",
        category: "clothing",
        price: 89.99,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Professional running shoes",
        featured: false
    },
    {
        id: 11,
        name: "Baggy Jeans",
        price: 50.00,
        rating: 4.8,
        image: "https://media.istockphoto.com/id/2185921303/photo/casual-urban-style-featuring-baggy-jeans-and-bicycle.jpg?s=612x612&w=0&k=20&c=Kg0L5qQnq6Ks12Ef5AmD0Z5EOkikayd7IOb_eQGR0Ds=",
        description: "Stylish baggy jeans for a relaxed look",
        featured: true
    },

    // Electronics (10 products)
    {
        id: 11,
        name: "Smartphone Pro",
        category: "electronics",
        price: 899.99,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Latest smartphone with advanced features",
        featured: true
    },
    {
        id: 12,
        name: "Laptop Ultra",
        category: "electronics",
        price: 1299.99,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "High-performance laptop for professionals",
        featured: true
    },
    {
        id: 13,
        name: "Wireless Earbuds",
        category: "electronics",
        price: 129.99,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Premium sound quality wireless earbuds",
        featured: false
    },
    {
        id: 14,
        name: "Smart Watch",
        category: "electronics",
        price: 299.99,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Feature-packed smart watch",
        featured: true
    },
    {
        id: 15,
        name: "Gaming Console",
        category: "electronics",
        price: 499.99,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Latest generation gaming console",
        featured: false
    },
    {
        id: 16,
        name: "4K Television",
        category: "electronics",
        price: 799.99,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "55-inch 4K Ultra HD Smart TV",
        featured: false
    },
    {
        id: 17,
        name: "Tablet Pro",
        category: "electronics",
        price: 599.99,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Powerful tablet for work and entertainment",
        featured: false
    },
    {
        id: 18,
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 89.99,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Portable Bluetooth speaker with great sound",
        featured: false
    },
    {
        id: 19,
        name: "Camera DSLR",
        category: "electronics",
        price: 899.99,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Professional DSLR camera kit",
        featured: true
    },
    {
        id: 20,
        name: "Wireless Keyboard",
        category: "electronics",
        price: 79.99,
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Ergonomic wireless keyboard",
        featured: false
    },

    // Home & Garden (10 products)
    {
        id: 21,
        name: "Sofa Set",
        category: "home-garden",
        price: 899.99,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Modern 3-seater sofa set",
        featured: true
    },
    {
        id: 22,
        name: "Coffee Table",
        category: "home-garden",
        price: 199.99,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Glass top modern coffee table",
        featured: false
    },
    {
        id: 23,
        name: "Bed Frame",
        category: "home-garden",
        price: 499.99,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Queen size wooden bed frame",
        featured: true
    },
    {
        id: 24,
        name: "Dining Table Set",
        category: "home-garden",
        price: 699.99,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "6-seater dining table with chairs",
        featured: false
    },
    {
        id: 25,
        name: "Garden Furniture",
        category: "home-garden",
        price: 399.99,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Outdoor patio furniture set",
        featured: false
    },
    {
        id: 26,
        name: "Kitchen Blender",
        category: "home-garden",
        price: 89.99,
        rating: 4.5,
        image: "https://media.istockphoto.com/id/512979895/photo/impressed-with-her-culinary-skills.jpg?s=612x612&w=0&k=20&c=KDJjI-y6Q9aYxG8mN2Ue2Y5lEw8iwYy9ZCg0c_v1mN8=",
        description: "High-speed kitchen blender",
        featured: false
    },
    {
        id: 27,
        name: "Vacuum Cleaner",
        category: "home-garden",
        price: 199.99,
        rating: 4.6,
        image: "https://media.istockphoto.com/id/2244146103/photo/woman-cleaning-bedroom-floor-with-cordless-vacuum-cleaner.jpg?s=612x612&w=0&k=20&c=HJFfvCmRMoQcfVCQO14XX7EuL7sD8GRQJzmZ2ao6AGo=",
        description: "Cordless stick vacuum cleaner",
        featured: false
    },
    {
        id: 28,
        name: "Air Purifier",
        category: "home-garden",
        price: 249.99,
        rating: 4.7,
        image: "https://media.istockphoto.com/id/1364110607/photo/young-woman-in-living-room-setting-up-home-air-purifier.jpg?s=612x612&w=0&k=20&c=3_d2Ky-6paggHCSfwCkoKv7Goi1QKxKZ_-nL5wvNbWk=",
        description: "HEPA air purifier for large rooms",
        featured: false
    },
    {
        id: 29,
        name: "Bedding Set",
        category: "home-garden",
        price: 129.99,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Premium cotton bedding set",
        featured: true
    },
    {
        id: 30,
        name: "Wall Art",
        category: "home-garden",
        price: 79.99,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Modern abstract wall art",
        featured: false
    },

    // Beauty & Health (10 products)
    {
        id: 31,
        name: "Vitamin C Serum",
        category: "beauty",
        price: 34.99,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1723951174326-2a97221d3b7f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dml0YW1pbiUyMGMlMjBzZXJ1bXxlbnwwfHwwfHx8MA%3D%3D",
        description: "Anti-aging vitamin C serum",
        featured: true
    },
    {
        id: 32,
        name: "Moisturizer Cream",
        category: "beauty",
        price: 29.99,
        rating: 4.6,
        image: "https://cdn.pixabay.com/photo/2020/08/09/15/58/cosmetics-5475900_1280.jpg",
        description: "Hydrating daily moisturizer",
        featured: false
    },
    {
        id: 33,
        name: "Electric Toothbrush",
        category: "beauty",
        price: 79.99,
        rating: 4.8,
        image: "https://media.istockphoto.com/id/1301030509/photo/electric-toothbrush-dental-and-oral-care-concept.jpg?s=612x612&w=0&k=20&c=6xmWNqpZKznu0owvwrKtv8Q4CZCLq3kUHGNrLCl94Uk=",
        description: "Professional electric toothbrush",
        featured: false
    },
    {
        id: 34,
        name: "Hair Dryer",
        category: "beauty",
        price: 89.99,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Ionic hair dryer with diffuser",
        featured: false
    },
    {
        id: 35,
        name: "Perfume Collection",
        category: "beauty",
        price: 129.99,
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Premium fragrance collection",
        featured: true
    },
    {
        id: 36,
        name: "Makeup Kit",
        category: "beauty",
        price: 59.99,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Complete makeup kit with brushes",
        featured: false
    },
    {
        id: 37,
        name: "Fitness Tracker",
        category: "beauty",
        price: 149.99,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Advanced fitness tracking watch",
        featured: false
    },
    {
        id: 38,
        name: "Yoga Mat",
        category: "beauty",
        price: 39.99,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Non-slip premium yoga mat",
        featured: false
    },
    {
        id: 39,
        name: "Shampoo & Conditioner",
        category: "beauty",
        price: 24.99,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Organic shampoo and conditioner set",
        featured: false
    },
    {
        id: 40,
        name: "Face Mask Pack",
        category: "beauty",
        price: 19.99,
        rating: 4.6,
        image: "https://media.istockphoto.com/id/921797424/photo/woman-in-mask-on-face-in-spa-beauty-salon.jpg?s=2048x2048&w=is&k=20&c=Fq3ftAIUPpYQ0MSFo9Ak4bheQhML0uXxmrhSZcTt_wM=",
        description: "Sheet face mask variety pack",
        featured: true
    },

    // Sports & Outdoors (10 products)
    {
        id: 41,
        name: "Mountain Bike",
        category: "sports",
        price: 599.99,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "All-terrain mountain bike",
        featured: true
    },
    {
        id: 42,
        name: "Camping Tent",
        category: "sports",
        price: 199.99,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1504851149312-7a075b496cc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "4-person waterproof camping tent",
        featured: false
    },
    {
        id: 43,
        name: "Fishing Rod Set",
        category: "sports",
        price: 129.99,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Professional fishing rod combo",
        featured: false
    },
    {
        id: 44,
        name: "Basketball",
        category: "sports",
        price: 29.99,
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Official size basketball",
        featured: false
    },
    {
        id: 45,
        name: "Tennis Racket",
        category: "sports",
        price: 89.99,
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Professional tennis racket",
        featured: true
    },
    {
        id: 46,
        name: "Hiking Backpack",
        category: "sports",
        price: 79.99,
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "50L waterproof hiking backpack",
        featured: false
    },
    {
        id: 47,
        name: "Running Shoes",
        category: "sports",
        price: 119.99,
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Professional marathon running shoes",
        featured: true
    },
    {
        id: 48,
        name: "Yoga Set",
        category: "sports",
        price: 49.99,
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Complete yoga accessories set",
        featured: false
    },
    {
        id: 49,
        name: "Dumbbell Set",
        category: "sports",
        price: 149.99,
        rating: 4.6,
        image: "https://media.istockphoto.com/id/2164632100/photo/several-dumbbells-in-a-row-with-incremental-weights-on-a-hardwood-floor-under-a-spotlight.webp?a=1&b=1&s=612x612&w=0&k=20&c=N0BtTXPx6GJyETDXEygB8Vx0OUucQTETEIRG_T227SI=",
        description: "Adjustable dumbbell weight set",
        featured: false
    },
    {
        id: 50,
        name: "Surfboard",
        category: "sports",
        price: 399.99,
        rating: 4.9,
        image: "https://plus.unsplash.com/premium_photo-1667865667926-a1f8b7339950?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c3VyZiUyMGJvYXJkfGVufDB8fDB8fHww",
        description: "Professional fiberglass surfboard",
        featured: true
    }
];

// Export products for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { products };
}

// Function to get products by category
function getProductsByCategory(category) {
    return products.filter(product => product.category === category);
}

// Function to get featured products
function getFeaturedProducts() {
    return products.filter(product => product.featured);
}

// Function to search products
function searchProducts(query) {
    return products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    );
}
