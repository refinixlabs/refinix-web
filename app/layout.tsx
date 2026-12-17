import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.refinix.in"),

  title: "Web Design & Development for Growing Businesses | Refinix Solution",
  description:
    "Modern, fast, mobile-friendly websites for growing businesses. Book a free consultation and get a clear, honest quote.",

  applicationName: "Refinix Solutions",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Refinix Solutions",
    title: "Professional Website Development | Refinix Solutions",
    description: "Modern websites built to help businesses grow online.",
    url: "https://www.refinix.in",
  },

  twitter: {
    card: "summary_large_image",
  },

  robots: {
    index: true,
    follow: true,
  },

  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
