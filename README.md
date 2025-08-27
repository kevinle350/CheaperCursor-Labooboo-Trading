# Labooboo Trading Website

A super simple home page for a trading website built with HTML, CSS, JavaScript, and Shopify API integration.

## Features

- Clean, modern responsive design
- Real-time simulated market price updates
- Smooth scrolling navigation
- Interactive animations
- Shopify API integration ready
- Mobile-friendly design

## How to Run Locally

### Option 1: Direct File Opening (Simplest)
1. Navigate to the project folder in Finder
2. Double-click on `index.html`
3. The website will open in your default browser

### Option 2: Using Python HTTP Server (Recommended)
```bash
# Navigate to the project directory
cd /Users/kevinle/Desktop/clad/labooboo-app

# Python 3 (most common)
python3 -m http.server 8000

# Or Python 2 (if needed)
python -m SimpleHTTPServer 8000

# Then open: http://localhost:8000
```

### Option 3: Using Node.js HTTP Server
```bash
# Install http-server globally (one time only)
npm install -g http-server

# Navigate to project directory and run
cd /Users/kevinle/Desktop/clad/labooboo-app
http-server

# Usually runs on: http://localhost:8080
```

### Option 4: Using Live Server (VS Code Extension)
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html` in VS Code
3. Select "Open with Live Server"

### Option 5: Using PHP Built-in Server
```bash
cd /Users/kevinle/Desktop/clad/labooboo-app
php -S localhost:8000
```

## File Structure

```
labooboo-app/
├── index.html          # Main website HTML
├── styles.css          # All styling and responsive design
├── script.js           # Interactive functionality
├── shopify-config.js   # Shopify API configuration
└── README.md           # This file
```

## Features Included

- **Responsive Navigation**: Fixed header with smooth scrolling
- **Hero Section**: Compelling call-to-action with simulated market data
- **Features Section**: Trading platform benefits
- **Live Market Simulation**: Price updates every 5 seconds
- **Shopify Integration**: Ready for e-commerce functionality
- **Mobile Responsive**: Works on all screen sizes

## Shopify Setup (Optional)

To connect with a real Shopify store:

1. Edit `shopify-config.js`
2. Replace `labooboo-trading.myshopify.com` with your store domain
3. Add your Shopify Storefront Access Token
4. Configure product categories as needed

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Quick Start

The fastest way to see your website:

```bash
# Open terminal and run:
cd /Users/kevinle/Desktop/clad/labooboo-app
python3 -m http.server 8000

# Then open your browser to:
# http://localhost:8000
```

Your Labooboo Trading website will be live with simulated market data, interactive buttons, and a professional trading platform design!
