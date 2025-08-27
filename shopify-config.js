// Shopify API Configuration for Labooboo Trading
// This file sets up the basic configuration for Shopify integration

const ShopifyConfig = {
    // Store configuration
    store: {
        // Replace with your actual Shopify store domain
        domain: 'labooboo-trading.myshopify.com',
        // Replace with your actual storefront access token
        storefrontAccessToken: 'your-storefront-access-token-here',
        // API version
        apiVersion: '2024-01'
    },

    // Product configuration for trading-related items
    productCategories: {
        tradingTools: 'trading-tools',
        subscriptions: 'subscriptions',
        education: 'education',
        signals: 'trading-signals'
    },

    // Currency settings
    currency: 'USD',

    // Cart configuration
    cart: {
        cookieName: 'labooboo_cart',
        expiryDays: 30
    }
};

// Shopify Storefront API GraphQL queries
const ShopifyQueries = {
    // Get products query
    getProducts: `
        query getProducts($first: Int!) {
            products(first: $first) {
                edges {
                    node {
                        id
                        title
                        description
                        handle
                        availableForSale
                        priceRange {
                            minVariantPrice {
                                amount
                                currencyCode
                            }
                        }
                        images(first: 1) {
                            edges {
                                node {
                                    url
                                    altText
                                }
                            }
                        }
                        variants(first: 1) {
                            edges {
                                node {
                                    id
                                    availableForSale
                                    price {
                                        amount
                                        currencyCode
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    `,

    // Create cart mutation
    createCart: `
        mutation cartCreate($input: CartInput!) {
            cartCreate(input: $input) {
                cart {
                    id
                    checkoutUrl
                    totalQuantity
                    cost {
                        totalAmount {
                            amount
                            currencyCode
                        }
                    }
                }
                userErrors {
                    field
                    message
                }
            }
        }
    `,

    // Add to cart mutation
    addToCart: `
        mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
            cartLinesAdd(cartId: $cartId, lines: $lines) {
                cart {
                    id
                    totalQuantity
                    cost {
                        totalAmount {
                            amount
                            currencyCode
                        }
                    }
                    lines(first: 10) {
                        edges {
                            node {
                                id
                                quantity
                                merchandise {
                                    ... on ProductVariant {
                                        id
                                        title
                                        product {
                                            title
                                        }
                                        price {
                                            amount
                                            currencyCode
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                userErrors {
                    field
                    message
                }
            }
        }
    `
};

// Enhanced Shopify API helper class
class ShopifyAPI {
    constructor(config) {
        this.config = config;
        this.baseUrl = `https://${config.store.domain}/api/${config.store.apiVersion}/graphql.json`;
        this.headers = {
            'Content-Type': 'application/json',
            'X-Shopify-Storefront-Access-Token': config.store.storefrontAccessToken
        };
    }

    // Make GraphQL request to Shopify
    async makeRequest(query, variables = {}) {
        try {
            const response = await fetch(this.baseUrl, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify({
                    query: query,
                    variables: variables
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            if (data.errors) {
                throw new Error('GraphQL errors: ' + JSON.stringify(data.errors));
            }

            return data.data;
        } catch (error) {
            console.error('Shopify API request failed:', error);
            throw error;
        }
    }

    // Get products from Shopify
    async getProducts(first = 10) {
        try {
            const data = await this.makeRequest(ShopifyQueries.getProducts, { first });
            return data.products.edges.map(edge => edge.node);
        } catch (error) {
            console.error('Failed to fetch products:', error);
            return [];
        }
    }

    // Create a new cart
    async createCart() {
        try {
            const data = await this.makeRequest(ShopifyQueries.createCart, {
                input: {
                    lines: []
                }
            });
            
            if (data.cartCreate.userErrors.length > 0) {
                throw new Error('Cart creation errors: ' + JSON.stringify(data.cartCreate.userErrors));
            }

            return data.cartCreate.cart;
        } catch (error) {
            console.error('Failed to create cart:', error);
            throw error;
        }
    }

    // Add item to cart
    async addToCart(cartId, variantId, quantity = 1) {
        try {
            const data = await this.makeRequest(ShopifyQueries.addToCart, {
                cartId: cartId,
                lines: [{
                    merchandiseId: variantId,
                    quantity: quantity
                }]
            });

            if (data.cartLinesAdd.userErrors.length > 0) {
                throw new Error('Add to cart errors: ' + JSON.stringify(data.cartLinesAdd.userErrors));
            }

            return data.cartLinesAdd.cart;
        } catch (error) {
            console.error('Failed to add to cart:', error);
            throw error;
        }
    }
}

// Initialize Shopify API instance
const shopifyAPI = new ShopifyAPI(ShopifyConfig);

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ShopifyConfig, ShopifyQueries, ShopifyAPI, shopifyAPI };
}

// Trading-specific product templates for Shopify
const TradingProductTemplates = {
    // Basic trading subscription
    basicPlan: {
        title: 'Basic Trading Plan',
        description: 'Perfect for beginners starting their trading journey',
        price: '29.99',
        features: [
            'Real-time market data',
            'Basic trading tools',
            'Email support',
            'Mobile app access'
        ]
    },

    // Premium trading subscription
    premiumPlan: {
        title: 'Premium Trading Plan',
        description: 'Advanced tools for serious traders',
        price: '99.99',
        features: [
            'All Basic features',
            'Advanced analytics',
            'Priority support',
            'Custom indicators',
            'API access'
        ]
    },

    // Trading signals service
    tradingSignals: {
        title: 'Trading Signals Service',
        description: 'Professional trading signals from expert traders',
        price: '49.99',
        features: [
            'Daily trading signals',
            'Entry and exit points',
            'Risk management tips',
            'WhatsApp/Telegram alerts'
        ]
    }
};

// Sample integration functions
function displayProducts() {
    console.log('Displaying Shopify products on the trading platform...');
    // This would integrate with the main website to show products
}

function setupTradingPlans() {
    console.log('Setting up trading subscription plans...');
    // This would create the subscription products in Shopify
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Shopify configuration loaded for Labooboo Trading');
    
    // Set up event listeners for product-related actions
    const getStartedButtons = document.querySelectorAll('.cta-button, .primary-btn');
    getStartedButtons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('Trading plan selection would open here');
            // In a real implementation, this would show available trading plans
        });
    });
});
