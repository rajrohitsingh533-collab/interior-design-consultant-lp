import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://luxeinteriors.com"),
  title: "LUXE INTERIORS | Premium Interior Design & Consultation Studio",
  description: "Bespoke luxury interior design studio specializing in crafting high-end residential, villas, penthouses, and commercial spaces that blend timeless elegance with modern living.",
  keywords: "interior design, luxury homes, residential design, commercial design, high-end renovation, bespoke furniture, premium decor, interior consultant, space planning, penthouses",
  authors: [{ name: "Luxe Interiors" }],
  openGraph: {
    title: "LUXE INTERIORS | Premium Interior Design & Consultation Studio",
    description: "Bespoke luxury interior design studio specializing in crafting high-end residential, villas, penthouses, and commercial spaces that blend timeless elegance with modern living.",
    url: "https://luxeinteriors.com",
    siteName: "Luxe Interiors",
    images: [
      {
        url: "/images/hero_interior.jpg",
        width: 1200,
        height: 630,
        alt: "Luxe Interiors - Luxury Living Room",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LUXE INTERIORS | Premium Interior Design & Consultation Studio",
    description: "Bespoke luxury interior design studio specializing in crafting high-end residential, villas, penthouses, and commercial spaces that blend timeless elegance with modern living.",
    images: ["/images/hero_interior.jpg"],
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
      className={`${inter.variable} ${cormorant.variable} antialiased h-full`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-accent/20 selection:text-accent">
        {children}
      </body>
    </html>
  );
}
