# OG Image API

Generate beautiful Open Graph images dynamically via API. Perfect for blogs, products, and social media sharing.

## Features

- 🚀 **Lightning Fast** - Generate images in under 100ms using Edge runtime
- 🎨 **Customizable** - Custom colors, fonts, dimensions, and templates
- 🔐 **API Key Support** - Secure your API with key-based authentication
- 💰 **Monetization Ready** - Built-in Lemon Squeezy payment integration
- 📱 **Responsive Design** - Beautiful dashboard and playground
- 🌐 **SEO Optimized** - Built with Next.js for maximum performance

## Quick Start

### Demo Mode (No API Key Required)

```
GET /api/og?title=Hello World&description=My first OG image&demo=true
```

### With API Key

```
GET /api/og?title=Hello World&api_key=YOUR_API_KEY
```

Or use the header:

```bash
curl -H "x-api-key: YOUR_API_KEY" "https://your-domain.com/api/og?title=Hello"
```

## Parameters

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `title` | string | "Hello World" | Main title text |
| `description` | string | "" | Subtitle or description |
| `bg` | string | #6366f1 | Background color (hex) |
| `color` | string | #ffffff | Text color (hex) |
| `width` | number | 1200 | Image width (max 2000) |
| `height` | number | 630 | Image height (max 2000) |
| `fontSize` | string | 64px | Title font size |
| `template` | string | default | Template: default, blog, product, social |
| `author` | string | "" | Author name (shown in corner) |
| `logo` | string | "" | Logo image URL |
| `demo` | string | "" | Set to "true" for demo mode |
| `api_key` | string | "" | Your API key |

## Templates

### Default
```
GET /api/og?title=My Title&template=default
```

### Blog
```
GET /api/og?title=My Blog Post&description=Read more...&template=blog
```

### Product
```
GET /api/og?title=My Product&description=Buy now!&template=product
```

### Social
```
GET /api/og?title=Check this out!&template=social
```

## Deployment

### Deploy to Vercel (Recommended)

1. **Fork or clone this repository**

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub (use VPN if needed)
   - Click "New Project"
   - Import your repository

3. **Configure Environment Variables**
   ```
   LEMON_SQUEEZY_WEBHOOK_SECRET=your_webhook_secret
   LEMON_SQUEEZY_API_KEY=your_api_key
   ```

4. **Deploy**
   - Click "Deploy"
   - Your API will be live at `https://your-project.vercel.app`

### Deploy to Netlify

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Sign up with GitHub
   - Drag and drop the `.next` folder

## Lemon Squeezy Integration

### Setup

1. **Create Lemon Squeezy Account**
   - Go to [lemonsqueezy.com](https://lemonsqueezy.com)
   - Sign up (use VPN if needed)
   - Connect your PayPal account for payouts

2. **Create Products**
   - Create a "Pro" plan ($7/month)
   - Create a "Business" plan ($25/month)
   - Note the variant IDs

3. **Setup Webhook**
   - Go to Settings > Webhooks
   - Add webhook URL: `https://your-domain.com/api/webhook`
   - Copy the webhook secret to your environment variables

4. **Update Checkout Links**
   - Edit `src/app/pricing/page.tsx`
   - Replace the checkout links with your variant IDs

## Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/og-image-api.git
   cd og-image-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## API Usage Examples

### Next.js

```typescript
export const metadata = {
  openGraph: {
    title: 'My Website',
    description: 'Welcome to my website',
    images: [
      {
        url: 'https://your-domain.com/api/og?title=My Website',
        width: 1200,
        height: 630,
        alt: 'My Website OG Image',
      },
    ],
  },
};
```

### React

```jsx
function OGImage({ title, description }) {
  const url = `/api/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`;
  
  return (
    <head>
      <meta property="og:image" content={url} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
    </head>
  );
}
```

### HTML

```html
<meta property="og:image" content="https://your-domain.com/api/og?title=My Page" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
```

## Rate Limits

| Plan | Images/Month | Requests/Minute |
|------|-------------|-----------------|
| Free (Demo) | 500 | 10 |
| Pro | 5,000 | 60 |
| Business | 50,000 | 300 |

## Pricing

| Plan | Price | Features |
|------|-------|----------|
| Free | $0/month | 500 images, basic templates, demo mode |
| Pro | $7/month | 5,000 images, all templates, API key, custom fonts |
| Business | $25/month | 50,000 images, custom logos, webhooks, priority support |

## Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Image Generation**: @vercel/og
- **Payments**: Lemon Squeezy
- **Hosting**: Vercel

## Support

- 📧 Email: support@og-image-api.com
- 📖 Documentation: /docs
- 🎮 Playground: /playground

## License

MIT License - feel free to use this project for your own purposes.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
