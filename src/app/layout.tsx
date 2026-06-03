import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OG Image API - Dynamic Social Media Previews",
  description: "Generate beautiful Open Graph images dynamically via API. Perfect for blogs, products, and social media sharing.",
  keywords: ["OG Image", "Open Graph", "social media", "preview", "API", "dynamic images"],
  authors: [{ name: "OG Image API" }],
  openGraph: {
    title: "OG Image API - Dynamic Social Media Previews",
    description: "Generate beautiful Open Graph images dynamically via API. Perfect for blogs, products, and social media sharing.",
    url: "https://og-image-api.com",
    siteName: "OG Image API",
    images: [
      {
        url: "/api/og?title=OG Image API&description=Dynamic Social Media Previews&demo=true",
        width: 1200,
        height: 630,
        alt: "OG Image API Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OG Image API - Dynamic Social Media Previews",
    description: "Generate beautiful Open Graph images dynamically via API.",
    images: ["/api/og?title=OG Image API&description=Dynamic Social Media Previews&demo=true"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
