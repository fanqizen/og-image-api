import Link from "next/link";
import { ArrowRight, Zap, Shield, Globe, Code, Image, FileText } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Image className="w-8 h-8 text-purple-400" />
            <span className="text-2xl font-bold text-white">OG Image API</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <Link href="#features" className="text-gray-300 hover:text-white transition">Features</Link>
            <Link href="#pricing" className="text-gray-300 hover:text-white transition">Pricing</Link>
            <Link href="/docs" className="text-gray-300 hover:text-white transition">Docs</Link>
            <Link
              href="/playground"
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition"
            >
              Try Demo
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center px-4 py-2 bg-purple-900/50 rounded-full text-purple-300 text-sm mb-8">
            <Zap className="w-4 h-4 mr-2" />
            Generate OG Images in milliseconds
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Dynamic OG Images
            <br />
            <span className="text-purple-400">for Your Website</span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Generate beautiful Open Graph images dynamically via API. Perfect for blogs, products, and social media sharing. No design skills needed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/playground"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition flex items-center justify-center"
            >
              Try for Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link
              href="/docs"
              className="border border-gray-600 hover:border-purple-400 text-white px-8 py-4 rounded-lg text-lg font-semibold transition"
            >
              View Documentation
            </Link>
          </div>
        </div>

        {/* Preview */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="bg-slate-800 rounded-xl p-6 shadow-2xl border border-slate-700">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <pre className="text-left text-sm text-gray-300 overflow-x-auto">
              <code>{`GET /api/og?title=My Blog Post&description=Read more about...&bg=#6366f1

// Returns a 1200x630 PNG image
// Customize colors, fonts, dimensions`}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Why Choose OG Image API?</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Everything you need to generate beautiful social media previews for your website.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <FeatureCard
            icon={<Zap className="w-8 h-8 text-purple-400" />}
            title="Lightning Fast"
            description="Generate images in under 100ms using Edge runtime. No cold starts."
          />
          <FeatureCard
            icon={<Code className="w-8 h-8 text-purple-400" />}
            title="Simple API"
            description="Just a GET request with parameters. Works with any language or framework."
          />
          <FeatureCard
            icon={<Image className="w-8 h-8 text-purple-400" />}
            title="Templates"
            description="Pre-built templates for blogs, products, and social media posts."
          />
          <FeatureCard
            icon={<Shield className="w-8 h-8 text-purple-400" />}
            title="Reliable"
            description="99.9% uptime with global CDN distribution. Your images are always available."
          />
          <FeatureCard
            icon={<Globe className="w-8 h-8 text-purple-400" />}
            title="Customizable"
            description="Custom colors, fonts, dimensions, and even your own logos."
          />
          <FeatureCard
            icon={<FileText className="w-8 h-8 text-purple-400" />}
            title="Well Documented"
            description="Comprehensive docs with examples in multiple languages."
          />
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Start for free. Scale as you grow. No hidden fees.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <PricingCard
            name="Free"
            price="$0"
            period="/month"
            features={[
              "500 images/month",
              "1200x630 default size",
              "Basic templates",
              "Community support",
              "No API key required (demo)",
            ]}
            cta="Start Free"
            ctaLink="/playground"
            popular={false}
          />
          <PricingCard
            name="Pro"
            price="$7"
            period="/month"
            features={[
              "5,000 images/month",
              "Custom dimensions",
              "All templates",
              "Priority support",
              "API key access",
              "Custom fonts",
            ]}
            cta="Get Started"
            ctaLink="#"
            popular={true}
          />
          <PricingCard
            name="Business"
            price="$25"
            period="/month"
            features={[
              "50,000 images/month",
              "Custom dimensions",
              "All templates",
              "Priority support",
              "Multiple API keys",
              "Custom fonts & logos",
              "Webhook notifications",
            ]}
            cta="Contact Sales"
            ctaLink="#"
            popular={false}
          />
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-12 text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-white/80 mb-8 text-lg">
            Join thousands of developers using OG Image API to enhance their social media presence.
          </p>
          <Link
            href="/playground"
            className="bg-white text-purple-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition inline-flex items-center"
          >
            Try Demo Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Image className="w-6 h-6 text-purple-400" />
            <span className="text-lg font-semibold text-white">OG Image API</span>
          </div>
          <div className="flex space-x-6 text-gray-400">
            <Link href="/docs" className="hover:text-white transition">Documentation</Link>
            <Link href="/pricing" className="hover:text-white transition">Pricing</Link>
            <Link href="#" className="hover:text-white transition">GitHub</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-purple-500 transition">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}

function PricingCard({
  name,
  price,
  period,
  features,
  cta,
  ctaLink,
  popular,
}: {
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  ctaLink: string;
  popular: boolean;
}) {
  return (
    <div className={`bg-slate-800/50 border rounded-xl p-8 relative ${popular ? "border-purple-500 scale-105" : "border-slate-700"}`}>
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-sm">
          Most Popular
        </div>
      )}
      <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold text-white">{price}</span>
        <span className="text-gray-400">{period}</span>
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center text-gray-300">
            <svg className="w-5 h-5 text-purple-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
      <Link
        href={ctaLink}
        className={`block text-center py-3 rounded-lg font-semibold transition ${
          popular
            ? "bg-purple-600 hover:bg-purple-700 text-white"
            : "bg-slate-700 hover:bg-slate-600 text-white"
        }`}
      >
        {cta}
      </Link>
    </div>
  );
}
