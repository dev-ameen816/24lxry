# Clothing Catalog Website

A responsive clothing catalog website with multiple pages and WhatsApp integration.

## Features

- ✅ Responsive design for all screen sizes (mobile, tablet, desktop)
- ✅ Multiple pages: Home, Categories, More Info, About
- ✅ WhatsApp integration (+1 442-888-6970)
- ✅ Social media links section
- ✅ Product filtering by category
- ✅ Easy-to-update product structure

## File Structure

```
├── index.html          # Home page
├── categories.html     # Categories/Products page
├── more-info.html      # Information page (shipping, returns, FAQ)
├── about.html          # About page with social media
├── styles.css          # All styling
├── script.js           # JavaScript functionality
├── products.js         # Product data (UPDATE THIS!)
└── images/             # Place your product images here
    ├── tshirt1.jpg
    ├── tshirt2.jpg
    ├── jacket1.jpg
    └── ...
```

## How to Update Products

### Step 1: Add Your Images

1. Create an `images` folder in the project root
2. Add your product images to the `images` folder
3. Name them descriptively (e.g., `tshirt1.jpg`, `jacket1.jpg`, etc.)

### Step 2: Update products.js

Open `products.js` and update the products array. Each product should have:

```javascript
{
    id: 1,                                    // Unique number
    name: "Product Name",                     // Product title
    description: "Product description here",   // Product details
    price: "$29.99",                          // Price
    category: "tshirts",                      // Category: tshirts, jackets, accessories, or footwear
    image: "images/your-image.jpg"           // Path to your image
}
```

### Example:

```javascript
{
    id: 1,
    name: "Red Cotton T-Shirt",
    description: "Comfortable 100% cotton t-shirt in vibrant red. Perfect for casual wear.",
    price: "$35.00",
    category: "tshirts",
    image: "images/red-tshirt.jpg"
}
```

### Step 3: Update Social Media Links

Open `about.html` and update the social media links:

1. Find the social media cards (Instagram, Facebook, Twitter, TikTok, YouTube)
2. Update the `href` attributes with actual URLs
3. Update the `@your_handle` placeholders with real handles

Example:
```html
<a href="https://instagram.com/your_handle" class="social-card" id="instagram-card" target="_blank">
```

Also update the footer social links in all HTML files.

## Categories

Available categories:
- `tshirts` - T-Shirts
- `jackets` - Jackets
- `accessories` - Accessories
- `footwear` - Footwear

## WhatsApp Integration

The WhatsApp number is already set to: **+1 442-888-6970**

- Floating button appears on all pages
- Clicking a product opens WhatsApp with a pre-filled message
- Footer includes WhatsApp link

## Customization

### Colors

Edit `styles.css` and update the CSS variables at the top:

```css
:root {
    --primary-color: #2c3e50;    /* Main color */
    --secondary-color: #3498db;  /* Accent color */
    --accent-color: #e74c3c;     /* Highlight color */
}
```

### Brand Name

Replace "Fashion Catalog" in all HTML files with your brand name.

## Testing

1. Open `index.html` in a web browser
2. Test all navigation links
3. Test product filtering on Categories page
4. Test WhatsApp links
5. Test on mobile devices (resize browser or use mobile view)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Notes

- All images should be optimized for web (recommended: JPG or WebP format)
- Image dimensions: Recommended 800x800px or larger (square format works best)
- Keep product descriptions concise but informative
- Update the About page text with your actual story

## Deployment to Firebase Hosting

Your website is ready to deploy to Firebase Hosting (free `.web.app` domain).

### Step 1: Install Firebase CLI

Open PowerShell or Command Prompt and run:

```bash
npm install -g firebase-tools
```

If you don't have Node.js installed, download it from [nodejs.org](https://nodejs.org/)

### Step 2: Login to Firebase

```bash
firebase login
```

This will open your browser to sign in with your Google account.

### Step 3: Initialize Firebase Project

In your project directory, run:

```bash
firebase init hosting
```

When prompted:
- **Select "Use an existing project"** (if you have one) or **"Create a new project"**
- **Public directory**: Type `.` (just a dot, meaning current directory)
- **Single-page app**: Type `No` (we have multiple HTML pages)
- **Overwrite index.html**: Type `No` (we already have one)

### Step 4: Deploy

```bash
firebase deploy --only hosting
```

Your site will be live at: `https://your-project-id.web.app`

### Step 5: Custom Domain (Optional)

You can add a custom domain later in the Firebase Console.

## Support

For questions or issues, contact via WhatsApp: +1 442-888-6970

