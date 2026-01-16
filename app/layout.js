import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { DashboardProvider } from "./context/context";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Simplus - Simple Investing",
  description: "Your simple path to smart investing.",

  // ---------- FAVICON & APP ICONS ----------
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },

  // ---------- OPEN GRAPH (For WhatsApp, Facebook, LinkedIn) ----------
  openGraph: {
    title: "Simplus - Simple Investing",
    description: "Your simple path to smart investing.",
    url: "https://simplus-frontend-one.vercel.app/",
    siteName: "Simplus",
    images: [
      {
        url: "/og-image.png", // Place this file inside /public
        width: 1200,
        height: 630,
        alt: "Simplus - Smart Investing",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // ---------- TWITTER PREVIEW ----------
  twitter: {
    card: "summary_large_image",
    title: "Simplus - Simple Investing",
    description: "Your simple path to smart investing.",
    images: ["/og-image.png"],
  },

  // ---------- ANDROID / WINDOWS THEMES ----------
  // themeColor: "#ffffff",
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <DashboardProvider>{children}</DashboardProvider>

        {/* Toast notifications */}
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
