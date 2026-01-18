/**
 * CDN Configuration
 * 
 * This file abstracts CDN/storage URLs for easy switching between providers.
 * Currently using local assets, but can easily swap to:
 * - Bunny CDN: https://your-zone.b-cdn.net
 * - Bunny Storage: https://your-storage-zone.bunnycdn.com
 * - Cloudflare R2: https://your-bucket.r2.dev
 * - AWS CloudFront: https://your-distribution.cloudfront.net
 */

type CDNProvider = 'local' | 'bunny' | 'cloudflare' | 'custom';

interface CDNConfig {
  provider: CDNProvider;
  baseUrl: string;
  imageOptimization: boolean;
  // Bunny-specific settings (for future use)
  bunny?: {
    storageZone: string;
    pullZone: string;
    apiKey?: string;
  };
}

// ============================================
// CHANGE THIS CONFIG TO SWITCH CDN PROVIDERS
// ============================================
const config: CDNConfig = {
  provider: 'local',
  baseUrl: '', // Empty for local, full URL for CDN
  imageOptimization: true,
  // Uncomment and fill when ready to use Bunny:
  // bunny: {
  //   storageZone: 'your-storage-zone',
  //   pullZone: 'your-pull-zone.b-cdn.net',
  //   apiKey: import.meta.env.BUNNY_API_KEY,
  // },
};

/**
 * Get the full URL for an asset
 * @param path - Relative path to the asset (e.g., '/images/hero.jpg')
 * @returns Full URL with CDN prefix if configured
 */
export function getAssetUrl(path: string): string {
  // Ensure path starts with /
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  if (config.provider === 'local' || !config.baseUrl) {
    return normalizedPath;
  }

  // For Bunny CDN with image optimization
  if (config.provider === 'bunny' && config.imageOptimization) {
    return `${config.baseUrl}${normalizedPath}`;
  }

  return `${config.baseUrl}${normalizedPath}`;
}

/**
 * Get optimized image URL with resizing (Bunny CDN feature)
 * Falls back to original if not using Bunny
 */
export function getOptimizedImageUrl(
  path: string,
  options?: {
    width?: number;
    height?: number;
    quality?: number;
  }
): string {
  const baseUrl = getAssetUrl(path);

  // Bunny CDN image optimization query params
  if (config.provider === 'bunny' && config.imageOptimization && options) {
    const params = new URLSearchParams();
    if (options.width) params.set('width', options.width.toString());
    if (options.height) params.set('height', options.height.toString());
    if (options.quality) params.set('quality', options.quality.toString());

    const queryString = params.toString();
    return queryString ? `${baseUrl}?${queryString}` : baseUrl;
  }

  return baseUrl;
}

/**
 * Site configuration
 */
export const siteConfig = {
  name: 'BrewHouse Coffee',
  tagline: 'Artisan Coffee, Crafted with Care',
  description:
    'Welcome to BrewHouse Coffee - your neighborhood artisan coffee shop serving hand-crafted beverages and fresh pastries in a warm, inviting atmosphere.',
  url: 'https://brewhouse.coffee',
  email: 'hello@brewhouse.coffee',
  phone: '+1 (555) 123-4567',
  address: {
    street: '123 Coffee Lane',
    city: 'Portland',
    state: 'OR',
    zip: '97201',
    country: 'USA',
  },
  social: {
    instagram: 'https://instagram.com/brewhousecoffee',
    facebook: 'https://facebook.com/brewhousecoffee',
    twitter: 'https://twitter.com/brewhousecoffee',
  },
  hours: {
    weekdays: '7:00 AM - 8:00 PM',
    saturday: '8:00 AM - 9:00 PM',
    sunday: '8:00 AM - 6:00 PM',
  },
};

export default config;
