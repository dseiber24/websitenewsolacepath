// Shopify Store Integration
// Fetches products from Solace Path Shopify store and displays them

class ShopifyStoreIntegration {
    constructor() {
        this.shopifyDomain = 'solacepath.myshopify.com';
        this.storefrontAccessToken = null; // Will need to be configured
        this.storeContainer = document.querySelector('.collection-grid');
        this.maxProducts = 6; // Maximum products to display
        this.products = [];
        this.init();
    }

    init() {
        console.log('🛍️ Initializing Shopify Store Integration...');
        this.loadProducts();
    }

    async loadProducts() {
        try {
            console.log('📦 Loading products from Shopify...');
            
            // For now, we'll use the public products.json endpoint
            // This doesn't require authentication but has limited data
            const url = `https://${this.shopifyDomain}/products.json?limit=${this.maxProducts}`;
            
            const response = await fetch(url);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            this.products = data.products || [];
            
            console.log(`✅ Loaded ${this.products.length} products`);
            this.displayProducts();
            
        } catch (error) {
            console.error('❌ Error loading Shopify products:', error);
            this.displayFallback();
        }
    }

    displayProducts() {
        if (!this.storeContainer) {
            console.error('❌ Store container not found');
            return;
        }

        // Clear existing placeholder content
        this.storeContainer.innerHTML = '';

        if (this.products.length === 0) {
            this.displayFallback();
            return;
        }

        this.products.forEach(product => {
            const productElement = this.createProductElement(product);
            this.storeContainer.appendChild(productElement);
        });

        // Add "View All Products" button
        this.addViewAllButton();
    }

    createProductElement(product) {
        const productDiv = document.createElement('div');
        productDiv.className = 'collection-item shopify-product';
        
        // Get the first variant for pricing
        const firstVariant = product.variants && product.variants[0];
        const price = firstVariant ? `$${(firstVariant.price / 1).toFixed(2)}` : 'Price TBA';
        
        // Get the first image or use placeholder
        const imageUrl = product.images && product.images[0] 
            ? product.images[0].src 
            : 'assets/product-placeholder.png';
        
        // Clean up the product title (remove extra text if needed)
        const cleanTitle = this.cleanProductTitle(product.title);
        
        productDiv.innerHTML = `
            <div class="product-image-container">
                <img src="${imageUrl}" alt="${product.title}" class="collection-image" loading="lazy">
                <div class="product-overlay">
                    <button class="quick-view-btn" onclick="window.open('https://${this.shopifyDomain}/products/${product.handle}', '_blank')">
                        <i class="fas fa-eye"></i> View Product
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title">${cleanTitle}</h3>
                <p class="product-price">${price}</p>
                <div class="product-actions">
                    <button class="add-to-cart-btn" onclick="window.open('https://${this.shopifyDomain}/products/${product.handle}', '_blank')">
                        <i class="fas fa-shopping-cart"></i> Shop Now
                    </button>
                </div>
            </div>
        `;

        return productDiv;
    }

    cleanProductTitle(title) {
        // Remove common Shopify title additions and clean up
        return title
            .replace(/\s*-\s*Solace Path.*$/i, '')
            .replace(/\s*\|\s*Solace Path.*$/i, '')
            .trim();
    }

    addViewAllButton() {
        const viewAllDiv = document.createElement('div');
        viewAllDiv.className = 'collection-item view-all-products';
        viewAllDiv.innerHTML = `
            <div class="view-all-content">
                <div class="view-all-icon">
                    <i class="fas fa-arrow-right"></i>
                </div>
                <h3>View All Products</h3>
                <p>Explore our complete collection</p>
                <button class="view-all-btn" onclick="window.open('https://${this.shopifyDomain}', '_blank')">
                    Visit Store
                </button>
            </div>
        `;
        this.storeContainer.appendChild(viewAllDiv);
    }

    displayFallback() {
        console.log('📦 Displaying fallback products...');
        
        // Keep some placeholder products if Shopify fails to load
        const fallbackProducts = [
            {
                title: 'Solace Path Hoodie',
                price: '$45.99',
                image: 'assets/hoodie-placeholder.svg',
                description: 'Premium quality hoodie with Solace Path branding'
            },
            {
                title: 'Team Jersey',
                price: '$39.99',
                image: 'assets/jersey-placeholder.svg',
                description: 'Official Solace Path team jersey'
            },
            {
                title: 'Logo T-Shirt',
                price: '$24.99',
                image: 'assets/shirt-placeholder.svg',
                description: 'Comfortable t-shirt with Solace Path logo'
            }
        ];

        this.storeContainer.innerHTML = '';
        
        fallbackProducts.forEach(product => {
            const productDiv = document.createElement('div');
            productDiv.className = 'collection-item fallback-product';
            productDiv.innerHTML = `
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.title}" class="collection-image">
                    <div class="product-overlay">
                        <button class="quick-view-btn" onclick="window.open('https://${this.shopifyDomain}', '_blank')">
                            <i class="fas fa-external-link-alt"></i> Visit Store
                        </button>
                    </div>
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.title}</h3>
                    <p class="product-price">${product.price}</p>
                    <div class="product-actions">
                        <button class="add-to-cart-btn" onclick="window.open('https://${this.shopifyDomain}', '_blank')">
                            <i class="fas fa-shopping-cart"></i> Shop Now
                        </button>
                    </div>
                </div>
            `;
            this.storeContainer.appendChild(productDiv);
        });

        this.addViewAllButton();
    }

    // Method to manually refresh products
    refresh() {
        console.log('🔄 Refreshing Shopify products...');
        this.loadProducts();
    }
}

// Auto-initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.collection-grid')) {
        window.shopifyStore = new ShopifyStoreIntegration();
    }
});

// Export for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ShopifyStoreIntegration;
}