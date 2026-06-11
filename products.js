// Product Data Structure
// UPDATE THIS FILE WITH YOUR PRODUCTS: images, descriptions, and prices

const products = [
    // Example Product 1 - T-Shirt
    {
        id: 1,
        name: "XXIV black shirt",
        description: "Comfortable cotton t-shirt perfect for everyday wear. Soft fabric and relaxed fit.",
        price: "₦45,000",
        category: "tshirts",
        image: "images/24black shirt.jpeg"
    },
    // Example Product 2 - T-Shirt
    {
        id: 2,
        name: "XXIV white shirt",
        description: "Stylish white t-shirt with modern graphic design. 100% cotton, pre-shrunk.",
        price: "₦45,000",
        category: "tshirts",
        image: "images/24 white shirt.jpeg"
    },
    // Example Product 3 - Jacket
    {
        id: 3,
        name: "XXIV black shirt",
        description: "Comfortable cotton t-shirt perfect for everyday wear. Soft fabric and relaxed fit.",
        price: "₦45,000",
        category: "tshirts",
        image: "images/24 blackshirtback.jpeg"
    },
    // Example Product 4 - Jacket
    {
        id: 4,
        name: "XXIV white shirt",
        description: "Stylish white t-shirt with modern graphic design. 100% cotton, pre-shrunk..",
        price: "₦45,000",
        category: "tshirts",
        image: "images/24whiteshirtback.jpeg" // Replace with your image path
    },
    // Example Product 5 - Accessories
    {
        id: 5,
        name: "XXIV white Tanktop",
        description: "unisex tanktop",
        price: "₦35,000",
        category: "tanktops",
        image: "images/24whitetanktop.jpeg" // Replace with your image path
    },
    // Example Product 6 - Accessories
    {
        id: 6,
        name: "XXIV black tanktop",
        description: "unisex tanktop",
        price: "₦35,000",
        category: "tanktops",
        image: "images/24blacktt.jpeg" // Replace with your image path
    },
    // Example Product 7 - Footwear
    {
        id: 7,
        name: "XXIV camo Jort pants.",
        description: "camo jort pants. Perfect for daily activities.",
        price: "₦45,000",
        category: "jortpants",
        image: "images/camo jort pant.jpeg" // Replace with your image path
    },
    // Example Product 8 - Footwear
    {
        id: 8,
        name: "XXIV Ladies luxury two piece, cut- out set.",
        description: "luxury two piece, cut- out set.",
        price: "₦35,000",
        category: "two piece set",
        image: "images/ladies luxury 2pcs.jpeg" // Replace with your image path
    },
    // Example Product 9 - Footwear
    {
        id: 9,
        name: "XXIV Grey Jersey",
        description: "Grey Jersey. Perfect for daily activities.",
        price: "₦50,000",
        category: "jerseys",
        image: "images/24 jersey front.jpeg" // Replace with your image path
    },
    // Example Product 10 - Footwear
    {
        id: 10,
        name: "XXIV Grey Jersey",
        description: "Grey Jersey. Perfect for daily activities.",
        price: " ₦50,000",
        category: "jerseys",
        image: "images/24 jersey.jpeg" // Replace with your image path
    },
    // Example Product 11 - Footwear
    
    
    {
        id: 11,
        name: "XXIV zip-up jacket & track pants",
        description: "zip-up jacket & track pants. Perfect for daily activities.",
        price: "₦75,000",
        category: "track pants",
        image: "images/zipup jacket back.jpeg" // Replace with your image path
    },
    // Example Product 12 - Footwear
    {
        id: 12,
        name: "XXIV zip-up jacket & track pants",
        description: "zip-up jacket & track pants. Perfect for daily activities.",
        price: "₦75,000",
        category: "track pants",
        image: "images/zipup jacket front.jpeg" // Replace with your image path
    },
    {
        id: 13,
        name: "XXIV REBEL BEANIE COLLECTIONS",
        description: "REBEL BEANIE COLLECTIONS. Perfect for daily activities.",
        price: "₦25,000",
        category: "rebel bannie",
        image: "images/24cap.jpeg" // Replace with your image path
    },
    {
        id: 14,
        name: "XXIV SLEEK LONGSLEEVE",
        description: "SLEEK LONGSLEEVE. Perfect for daily activities.",
        price: "₦65,000",
        category: "longsleeve",
        image: "images/24 longsleeve.jpeg" // Replace with your image path
    },
    
    // ADD MORE PRODUCTS HERE...
    // Copy the structure above and update the details
];

// Function to render products
function renderProducts(productsArray, containerId, limit = null) {
    const container = document.getElementById(containerId);
    if (!container) return;

    // Limit products if specified (for featured section)
    const productsToShow = limit ? productsArray.slice(0, limit) : productsArray;

    container.innerHTML = productsToShow.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                ${product.image ? 
                    `<img src="${product.image}" alt="${product.name}" onerror="this.parentElement.innerHTML='<i class=\\'fas fa-image\\'></i> Image not found'">` : 
                    '<i class="fas fa-image"></i>'
                }
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">${product.price}</div>
            </div>
        </div>
    `).join('');

    // Re-attach click handlers for new product cards
    const newProductCards = container.querySelectorAll('.product-card');
    newProductCards.forEach(card => {
        card.addEventListener('click', () => {
            const productName = card.querySelector('.product-name')?.textContent || 'Product';
            const productPrice = card.querySelector('.product-price')?.textContent || '';
            const whatsappMessage = encodeURIComponent(`Hi! I'm interested in ${productName} (${productPrice}). Can you tell me more about it?`);
            window.open(`https://wa.me/14428886970?text=${whatsappMessage}`, '_blank');
        });
    });
}

// Load products when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Render featured products on home page (first 4 products)
    if (document.getElementById('featuredProducts')) {
        renderProducts(products, 'featuredProducts', 4);
    }

    // Render all products on categories page
    if (document.getElementById('allProducts')) {
        renderProducts(products, 'allProducts');
    }
});

