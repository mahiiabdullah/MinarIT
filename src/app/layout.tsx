import type { Metadata, Viewport } from "next";
import { Inter, Outfit, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0F1E",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://minar.agency'),
  title: {
    default: 'Minar — Business Automation Agency',
    template: '%s | Minar',
  },
  description: 'Custom software and AI automation for restaurants, clinics, NGOs, and e-commerce businesses in Bangladesh.',
  keywords: [
    'business automation Bangladesh',
    'restaurant management software Dhaka',
    'clinic management system Bangladesh',
    'NGO software Bangladesh',
    'AI automation agency',
    'custom business software',
  ],
  authors: [{ name: 'Minar Agency' }],
  creator: 'Minar Agency',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://minar.agency',
    siteName: 'Minar Agency',
    title: 'Minar — Business Automation Agency',
    description: 'We replace manual operations with custom software and AI.',
    images: [{
      url: '/og-image.png',
      width: 1200,
      height: 630,
      alt: 'Minar Agency',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Minar — Business Automation Agency',
    description: 'Custom software and AI for businesses done with manual work.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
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
      className={`scroll-smooth ${inter.variable} ${outfit.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body
        className="min-h-screen bg-background text-text-primary antialiased"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <Navbar />
        <div className="flex flex-col min-h-screen">
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
