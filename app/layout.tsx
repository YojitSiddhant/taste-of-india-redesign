import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/ui/FloatingActions";

export const metadata: Metadata = {
  metadataBase: new URL("https://tasteofindiabpl.com"),
  title: {
    default: "Taste of India | Pure Veg Restaurant in Bhopal",
    template: "%s | Taste of India, Bhopal",
  },
  description:
    "Taste of India is a pure vegetarian restaurant in Bhopal offering family dining, catering, banquet hall and event services. Open all days 9:00 AM–11:00 PM.",
  keywords: [
    "Taste of India Bhopal",
    "Pure Veg Restaurant Bhopal",
    "Veg Restaurant MP Nagar",
    "Banquet Hall Bhopal",
    "Catering Services Bhopal",
    "Restaurant near Sargam Cinema",
  ],
  openGraph: {
    type: "website",
    url: "https://tasteofindiabpl.com",
    title: "Taste of India | Pure Veg Restaurant in Bhopal",
    description:
      "Pure vegetarian dining in Bhopal with banquet, catering and event services. Open all days 9:00 AM–11:00 PM.",
    siteName: "Taste of India",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Taste of India, Bhopal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Taste of India | Pure Veg Restaurant in Bhopal",
    description:
      "Pure vegetarian dining in Bhopal with banquet, catering and event services.",
    images: ["/og.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-gray-50">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}