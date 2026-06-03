import Link from "next/link";
import { ArrowLeft, Image, Check, Zap, Shield, Globe } from "lucide-react";

export default function Pricing() {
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
            <span className="text-xl font-bold text-white">Pricing</span>
          </div>
        </nav>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-white mb-4">Simple, Transparent Pricing</h1>
            <p className="text-xl text-gray-300">
              Start for free. Scale as you grow. No hidden fees.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <PricingCard
              name="Free"
              price="$0"
              period="/month"
              description="Perfect for trying out the API"
              features={[
                "500 images/month",
                "1200x630 default size",
                "Basic templates",
                "Community support",
                "No API key required (demo)",
                "10 requests/minute",
              ]}
              cta="Start Free"
              ctaLink="/playground"
              popular={false}
              icon={<Zap className="w-6 h-6 text-purple-400" />}
            />
            <PricingCard
              name="Pro"
              price="$7"
              period="/month"
              description="For developers and small projects"
              features={[
                "5,000 images/month",
                "Custom dimensions",
                "All templates",
                "Priority support",
                "API key access",
                "Custom fonts",
                "60 requests/minute",
                "Usage analytics",
              ]}
              cta="Get Started"
              ctaLink="#"
              popular={true}
              icon={<Shield className="w-6 h-6 text-purple-400" />}
            />
            <PricingCard
              name="Business"
              price="$25"
              period="/month"
              description="For agencies and high-traffic sites"
              features={[
                "50,000 images/month",
                "Custom dimensions",
                "All templates",
                "Priority support",
                "Multiple API keys",
                "Custom fonts & logos",
                "Webhook notifications",
                "300 requests/minute",
                "Dedicated support",
              ]}
              cta="Contact Sales"
              ctaLink="#"
              popular={false}
              icon={<Globe className="w-6 h-6 text-purple-400" />}
            />
          </div>

          {/* FAQ */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <FAQItem
                question="Can I try before I buy?"
                answer="Absolutely! The Free tier lets you generate 500 images per month without an API key. Just add `demo=true` to your requests."
              />
              <FAQItem
                question="What happens if I exceed my limit?"
                answer="Your requests will return a 429 status code. You can upgrade your plan at any time to increase your limits."
              />
              <FAQItem
                question="Do you offer refunds?"
                answer="Yes, we offer a 14-day money-back guarantee. If you're not satisfied, contact us for a full refund."
              />
              <FAQItem
                question="Can I cancel anytime?"
                answer="Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your billing period."
              />
              <FAQItem
                question="What payment methods do you accept?"
                answer="We accept all major credit cards, debit cards, and PayPal through our payment processor Lemon Squeezy."
              />
              <FAQItem
                question="Is there a free trial for Pro?"
                answer="The Free tier serves as your trial. You can test all basic features before upgrading to Pro."
              />
            </div>
          </section>

          {/* Enterprise */}
          <section className="mb-16">
            <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-8">
              <div className="flex flex-col md:flex-row items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-white mb-2">Need More?</h2>
                  <p className="text-gray-300 max-w-xl">
                    Custom plans available for enterprise customers. Get dedicated support, custom integrations, and volume discounts.
                  </p>
                </div>
                <Link
                  href="#"
                  className="mt-6 md:mt-0 bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold transition"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8">
              <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
              <p className="text-white/80 mb-6">
                Start generating beautiful OG images in seconds.
              </p>
              <Link
                href="/playground"
                className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-flex items-center"
              >
                Try Demo Now
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function PricingCard({
  name,
  price,
  period,
  description,
  features,
  cta,
  ctaLink,
  popular,
  icon,
}: {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  ctaLink: string;
  popular: boolean;
  icon: React.ReactNode;
}) {
  return (
    <div className={`bg-slate-800/50 border rounded-xl p-8 relative ${popular ? "border-purple-500 scale-105" : "border-slate-700"}`}>
      {popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-600 text-white px-4 py-1 rounded-full text-sm">
          Most Popular
        </div>
      )}
      <div className="mb-4">{icon}</div>
      <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
      <p className="text-gray-400 mb-4">{description}</p>
      <div className="mb-6">
        <span className="text-4xl font-bold text-white">{price}</span>
        <span className="text-gray-400">{period}</span>
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((feature, i) => (
          <li key={i} className="flex items-center text-gray-300">
            <Check className="w-5 h-5 text-purple-400 mr-2 flex-shrink-0" />
            <span>{feature}</span>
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

function FAQItem({ question, answer }: { question: string; answer: string }) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-2">{question}</h3>
      <p className="text-gray-400">{answer}</p>
    </div>
  );
}
