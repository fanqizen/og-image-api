"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Copy, Check, Image, RefreshCw } from "lucide-react";

export default function Playground() {
  const [title, setTitle] = useState("Hello World");
  const [description, setDescription] = useState("This is my OG image");
  const [bg, setBg] = useState("#6366f1");
  const [color, setColor] = useState("#ffffff");
  const [width, setWidth] = useState(1200);
  const [height, setHeight] = useState(630);
  const [template, setTemplate] = useState("default");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  const apiUrl = typeof window !== "undefined" ? window.location.origin : "";

  const generateUrl = () => {
    const params = new URLSearchParams({
      title,
      description,
      bg,
      color,
      width: width.toString(),
      height: height.toString(),
      template,
      demo: "true",
    });
    return `${apiUrl}/api/og?${params.toString()}`;
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(generateUrl());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const refreshPreview = () => {
    setLoading(true);
    // Force refresh by adding timestamp
    const img = document.getElementById("preview") as HTMLImageElement;
    if (img) {
      img.src = generateUrl() + "&t=" + Date.now();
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
            <span className="text-xl font-bold text-white">OG Image Playground</span>
          </div>
        </nav>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Controls */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h2 className="text-2xl font-bold text-white mb-6">Customize Your Image</h2>

            <div className="space-y-4">
              {/* Template */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Template</label>
                <select
                  value={template}
                  onChange={(e) => setTemplate(e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="default">Default</option>
                  <option value="blog">Blog Post</option>
                  <option value="product">Product</option>
                  <option value="social">Social Media</option>
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                  placeholder="Enter your title"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                  rows={3}
                  placeholder="Enter description"
                />
              </div>

              {/* Colors */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Background</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={bg}
                      onChange={(e) => setBg(e.target.value)}
                      className="w-10 h-10 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={bg}
                      onChange={(e) => setBg(e.target.value)}
                      className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Text Color</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="color"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="w-10 h-10 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={color}
                      onChange={(e) => setColor(e.target.value)}
                      className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-purple-500"
                    />
                  </div>
                </div>
              </div>

              {/* Dimensions */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Width</label>
                  <input
                    type="number"
                    value={width}
                    onChange={(e) => setWidth(parseInt(e.target.value))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                    min={100}
                    max={2000}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Height</label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(parseInt(e.target.value))}
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-purple-500"
                    min={100}
                    max={2000}
                  />
                </div>
              </div>

              {/* API URL */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">API URL</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={generateUrl()}
                    readOnly
                    className="flex-1 bg-slate-700 border border-slate-600 rounded-lg px-4 py-2 text-white text-sm font-mono focus:outline-none"
                  />
                  <button
                    onClick={copyUrl}
                    className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition flex items-center space-x-2"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? "Copied!" : "Copy"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Preview</h2>
              <button
                onClick={refreshPreview}
                className="text-gray-400 hover:text-white transition flex items-center space-x-2"
              >
                <RefreshCw className={`w-5 h-5 ${loading ? "animate-spin" : ""}`} />
                <span>Refresh</span>
              </button>
            </div>

            <div className="bg-slate-700 rounded-lg overflow-hidden">
              <img
                id="preview"
                src={generateUrl()}
                alt="OG Image Preview"
                className="w-full h-auto"
                onLoad={() => setLoading(false)}
                onError={() => setLoading(false)}
              />
            </div>

            <div className="mt-6 p-4 bg-slate-900 rounded-lg">
              <h3 className="text-sm font-medium text-gray-300 mb-2">Usage in HTML:</h3>
              <pre className="text-sm text-gray-400 overflow-x-auto">
                <code>{`<meta property="og:image" content="${generateUrl()}" />`}</code>
              </pre>
            </div>

            <div className="mt-6 p-4 bg-slate-900 rounded-lg">
              <h3 className="text-sm font-medium text-gray-300 mb-2">Usage in Next.js:</h3>
              <pre className="text-sm text-gray-400 overflow-x-auto">
                <code>{`export const metadata = {
  openGraph: {
    images: ['${generateUrl()}'],
  },
};`}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
