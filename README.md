# BrewHouse Coffee - Landing Page

A beautiful, performant coffee shop landing page built with **Astro** and deployed on **Cloudflare Pages**.

## 🚀 Tech Stack

- **Framework:** [Astro](https://astro.build) - Static site generator with zero JS by default
- **Styling:** [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS
- **Hosting:** [Cloudflare Pages](https://pages.cloudflare.com) - Free, fast edge deployment
- **CDN Ready:** Abstracted asset handling for easy Bunny CDN migration

## 📁 Project Structure

```
/
├── public/
│   ├── images/          # Static images (replace with real photos)
│   └── favicon.svg
├── src/
│   ├── components/      # Astro components
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── Features.astro
│   │   ├── Menu.astro
│   │   ├── About.astro
│   │   ├── Contact.astro
│   │   └── Footer.astro
│   ├── config/
│   │   └── cdn.ts       # CDN configuration (swap providers here)
│   ├── layouts/
│   │   └── BaseLayout.astro
│   └── pages/
│       └── index.astro
├── astro.config.mjs
├── tailwind.config.mjs
├── wrangler.toml        # Cloudflare Pages config
└── package.json
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:4321` to see your site.

### Building for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## ☁️ Deployment to Cloudflare Pages

### Option 1: Git Integration (Recommended)

1. Push your code to GitHub/GitLab
2. Go to [Cloudflare Pages Dashboard](https://dash.cloudflare.com/?to=/:account/pages)
3. Create new project → Connect to Git
4. Set build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Deploy!

### Option 2: Direct Upload

```bash
# Install Wrangler CLI
npm install -g wrangler

# Login to Cloudflare
wrangler login

# Deploy
npm run deploy
```

## 🔄 Switching to Bunny CDN (Future)

The project is set up for easy CDN migration. When you're ready:

### 1. Set up Bunny Storage + CDN

1. Create a [Bunny.net](https://bunny.net) account
2. Create a Storage Zone
3. Create a Pull Zone linked to your Storage Zone
4. Upload images to your Storage Zone

### 2. Update Configuration

Edit `src/config/cdn.ts`:

```typescript
const config: CDNConfig = {
  provider: 'bunny',
  baseUrl: 'https://your-pull-zone.b-cdn.net',
  imageOptimization: true,
  bunny: {
    storageZone: 'your-storage-zone',
    pullZone: 'your-pull-zone.b-cdn.net',
  },
};
```

### 3. That's it!

All images will now be served from Bunny CDN with automatic optimization.

## 🎨 Customization

### Brand Colors

Edit `tailwind.config.mjs` to change the color scheme:

```javascript
colors: {
  brand: {
    500: '#d4803d', // Primary color
    600: '#c66a32', // Hover state
    // ... more shades
  },
}
```

### Site Information

Edit `src/config/cdn.ts` to update:

- Business name
- Contact details
- Address
- Social media links
- Operating hours

### Images

Replace placeholder SVGs in `/public/images/` with real photographs:

- `hero-coffee.jpg` - 1920×1080px hero background
- `about-barista.jpg` - 800×600px about section
- `menu/*.jpg` - 400×400px menu items
- `og-image.jpg` - 1200×630px social share image

## 📱 Features

- ✅ Fully responsive design
- ✅ Mobile-first approach
- ✅ Smooth scroll navigation
- ✅ SEO optimized with meta tags
- ✅ Open Graph / Twitter cards
- ✅ JSON-LD structured data
- ✅ Accessible (ARIA labels)
- ✅ Fast (zero JS by default)
- ✅ Contact form ready
- ✅ Google Maps embed

## 📄 License

MIT License - feel free to use this for your own coffee shop!

---

Built with ☕ and Astro
