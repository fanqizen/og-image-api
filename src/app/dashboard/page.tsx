"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Image, Copy, Check, Key, BarChart3, CreditCard, Settings } from "lucide-react";

export default function Dashboard() {
  const [apiKey, setApiKey] = useState("");
  const [copied, setCopied] = useState(false);
  const [usage] = useState(42);
  const [limit] = useState(500);
  const [plan] = useState("Free");

  const generateKey = async () => {
    // In a real app, this would call the API to generate a key
    const newKey = `og_${Math.random().toString(36).substring(2, 15)}${Math.random().toString(36).substring(2, 15)}`;
    setApiKey(newKey);
  };

  const copyKey = () => {
    if (apiKey) {
      navigator.clipboard.writeText(apiKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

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
            <span className="text-xl font-bold text-white">Dashboard</span>
          </div>
        </nav>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-8">Your Dashboard</h1>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <StatCard
              icon={<BarChart3 className="w-6 h-6 text-purple-400" />}
              title="Images Generated"
              value={usage.toString()}
              subtitle={`of ${limit} monthly limit`}
            />
            <StatCard
              icon={<CreditCard className="w-6 h-6 text-purple-400" />}
              title="Current Plan"
              value={plan}
              subtitle="Upgrade for more"
            />
            <StatCard
              icon={<Key className="w-6 h-6 text-purple-400" />}
              title="API Key"
              value={apiKey ? "Active" : "Not Set"}
              subtitle={apiKey ? "Click to copy" : "Generate one below"}
            />
          </div>

          {/* API Key Section */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <Key className="w-6 h-6 text-purple-400 mr-2" />
              API Key Management
            </h2>

            {apiKey ? (
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <input
                    type="text"
                    value={apiKey}
                    readOnly
                    className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white font-mono"
                  />
                  <button
                    onClick={copyKey}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-lg transition flex items-center space-x-2"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? "Copied!" : "Copy"}</span>
                  </button>
                </div>
                <p className="text-gray-400 text-sm">
                  Use this key in the <code className="bg-slate-900 px-2 py-1 rounded text-purple-400">x-api-key</code> header or <code className="bg-slate-900 px-2 py-1 rounded text-purple-400">api_key</code> parameter.
                </p>
              </div>
            ) : (
              <div>
                <p className="text-gray-300 mb-4">
                  Generate an API key to start using the OG Image API in your projects.
                </p>
                <button
                  onClick={generateKey}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  Generate API Key
                </button>
              </div>
            )}
          </div>

          {/* Usage Example */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <Settings className="w-6 h-6 text-purple-400 mr-2" />
              Quick Start
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">1. Using Header (Recommended)</h3>
                <pre className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
                  <code className="text-sm text-gray-300">{`curl -H "x-api-key: ${apiKey || 'YOUR_API_KEY'}" \\
  "${typeof window !== 'undefined' ? window.location.origin : ''}/api/og?title=Hello"`}</code>
                </pre>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">2. Using Query Parameter</h3>
                <pre className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
                  <code className="text-sm text-gray-300">{`GET /api/og?title=Hello&api_key=${apiKey || 'YOUR_API_KEY'}`}</code>
                </pre>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">3. Demo Mode (No Key Required)</h3>
                <pre className="bg-slate-900 rounded-lg p-4 overflow-x-auto">
                  <code className="text-sm text-gray-300">{`GET /api/og?title=Hello&demo=true`}</code>
                </pre>
              </div>
            </div>
          </div>

          {/* Upgrade Section */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Need More?</h2>
                <p className="text-white/80 max-w-xl">
                  Upgrade to Pro for 5,000 images/month, custom dimensions, priority support, and more.
                </p>
              </div>
              <Link
                href="/pricing"
                className="mt-6 md:mt-0 bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                View Plans
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value, subtitle }: { icon: React.ReactNode; title: string; value: string; subtitle: string }) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
      <div className="flex items-center space-x-3 mb-4">
        {icon}
        <h3 className="text-gray-400 font-medium">{title}</h3>
      </div>
      <p className="text-3xl font-bold text-white mb-1">{value}</p>
      <p className="text-gray-500 text-sm">{subtitle}</p>
    </div>
  );
}
