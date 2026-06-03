import Link from "next/link";
import { ArrowLeft, Image, Code, Zap, Shield } from "lucide-react";

export default function Docs() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 text-white hover:text-purple-400 transition">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>
          <div className="flex items-center space-x-2">
            <Image className="w-6 h-6 text-purple-400" />
            <span className="text-xl font-bold text-white">Documentation</span>
          </div>
        </nav>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-4">API Documentation</h1>
            <p className="text-xl text-gray-300">
              Everything you need to integrate OG Image API into your project.
            </p>
          </div>

          {/* Quick Start */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <Zap className="w-8 h-8 text-purple-400 mr-3" />
              Quick Start
            </h2>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <p className="text-gray-300 mb-4">
                Generate an OG image with a simple GET request:
              </p>
              <pre className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
                <code className="text-green-400">{`GET https://your-domain.com/api/og?title=Hello&description=World`}</code>
              </pre>
              <p className="text-gray-300 mt-4">
                That&apos;s it! The API returns a PNG image that you can use in your meta tags.
              </p>
            </div>
          </section>

          {/* Parameters */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <Code className="w-8 h-8 text-purple-400 mr-3" />
              Parameters
            </h2>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left p-4 text-gray-300 font-medium">Parameter</th>
                    <th className="text-left p-4 text-gray-300 font-medium">Type</th>
                    <th className="text-left p-4 text-gray-300 font-medium">Default</th>
                    <th className="text-left p-4 text-gray-300 font-medium">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-700">
                    <td className="p-4 text-purple-400 font-mono">title</td>
                    <td className="p-4 text-gray-400">string</td>
                    <td className="p-4 text-gray-400">&quot;Hello World&quot;</td>
                    <td className="p-4 text-gray-300">Main title text</td>
                  </tr>
                  <tr className="border-b border-slate-700">
                    <td className="p-4 text-purple-400 font-mono">description</td>
                    <td className="p-4 text-gray-400">string</td>
                    <td className="p-4 text-gray-400">&quot;&quot;</td>
                    <td className="p-4 text-gray-300">Subtitle or description</td>
                  </tr>
                  <tr className="border-b border-slate-700">
                    <td className="p-4 text-purple-400 font-mono">bg</td>
                    <td className="p-4 text-gray-400">string</td>
                    <td className="p-4 text-gray-400">#6366f1</td>
                    <td className="p-4 text-gray-300">Background color (hex)</td>
                  </tr>
                  <tr className="border-b border-slate-700">
                    <td className="p-4 text-purple-400 font-mono">color</td>
                    <td className="p-4 text-gray-400">string</td>
                    <td className="p-4 text-gray-400">#ffffff</td>
                    <td className="p-4 text-gray-300">Text color (hex)</td>
                  </tr>
                  <tr className="border-b border-slate-700">
                    <td className="p-4 text-purple-400 font-mono">width</td>
                    <td className="p-4 text-gray-400">number</td>
                    <td className="p-4 text-gray-400">1200</td>
                    <td className="p-4 text-gray-300">Image width (max 2000)</td>
                  </tr>
                  <tr className="border-b border-slate-700">
                    <td className="p-4 text-purple-400 font-mono">height</td>
                    <td className="p-4 text-gray-400">number</td>
                    <td className="p-4 text-gray-400">630</td>
                    <td className="p-4 text-gray-300">Image height (max 2000)</td>
                  </tr>
                  <tr className="border-b border-slate-700">
                    <td className="p-4 text-purple-400 font-mono">fontSize</td>
                    <td className="p-4 text-gray-400">string</td>
                    <td className="p-4 text-gray-400">64px</td>
                    <td className="p-4 text-gray-300">Title font size</td>
                  </tr>
                  <tr className="border-b border-slate-700">
                    <td className="p-4 text-purple-400 font-mono">template</td>
                    <td className="p-4 text-gray-400">string</td>
                    <td className="p-4 text-gray-400">default</td>
                    <td className="p-4 text-gray-300">Template: default, blog, product, social</td>
                  </tr>
                  <tr className="border-b border-slate-700">
                    <td className="p-4 text-purple-400 font-mono">author</td>
                    <td className="p-4 text-gray-400">string</td>
                    <td className="p-4 text-gray-400">&quot;&quot;</td>
                    <td className="p-4 text-gray-300">Author name (shown in corner)</td>
                  </tr>
                  <tr>
                    <td className="p-4 text-purple-400 font-mono">logo</td>
                    <td className="p-4 text-gray-400">string</td>
                    <td className="p-4 text-gray-400">&quot;&quot;</td>
                    <td className="p-4 text-gray-300">Logo image URL</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Examples */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-6">Examples</h2>

            <div className="space-y-6">
              <ExampleCard
                title="Basic Usage"
                code={`// Simple OG image
GET /api/og?title=My Blog Post&description=Read more about web development

// Custom colors
GET /api/og?title=Hello&bg=#10b981&color=#000000

// Custom dimensions
GET /api/og?title=Wide Image&width=1600&height=900`}
              />

              <ExampleCard
                title="With Templates"
                code={`// Blog template
GET /api/og?template=blog&title=My Post&description=Learn something new

// Product template
GET /api/og?template=product&title=My Product&description=Buy now for $9.99

// Social template
GET /api/og?template=social&title=Check this out!&bg=#f5576c`}
              />

              <ExampleCard
                title="Next.js Integration"
                code={`// app/layout.tsx or page.tsx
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
};`}
              />

              <ExampleCard
                title="React Component"
                code={`// Using in React
function OGImage({ title, description }) {
  const url = \`/api/og?title=\${encodeURIComponent(title)}&description=\${encodeURIComponent(description)}\`;
  
  return (
    <head>
      <meta property="og:image" content={url} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
    </head>
  );
}`}
              />
            </div>
          </section>

          {/* Rate Limits */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
              <Shield className="w-8 h-8 text-purple-400 mr-3" />
              Rate Limits & Authentication
            </h2>
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Free Tier (Demo)</h3>
                  <ul className="list-disc list-inside text-gray-300 space-y-1">
                    <li>Add <code className="bg-slate-900 px-2 py-1 rounded text-purple-400">demo=true</code> parameter</li>
                    <li>No API key required</li>
                    <li>500 images/month</li>
                    <li>Rate limited to 10 requests/minute</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Pro Tier</h3>
                  <ul className="list-disc list-inside text-gray-300 space-y-1">
                    <li>Requires API key in <code className="bg-slate-900 px-2 py-1 rounded text-purple-400">x-api-key</code> header</li>
                    <li>5,000 images/month</li>
                    <li>Rate limited to 60 requests/minute</li>
                    <li>Priority support</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to Start?</h2>
              <p className="text-white/80 mb-6">
                Try the playground to see your OG images in real-time.
              </p>
              <Link
                href="/playground"
                className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-flex items-center"
              >
                Open Playground
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function ExampleCard({ title, code }: { title: string; code: string }) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-700">
        <h3 className="text-lg font-semibold text-white">{title}</h3>
      </div>
      <pre className="p-4 overflow-x-auto">
        <code className="text-sm text-gray-300">{code}</code>
      </pre>
    </div>
  );
}
