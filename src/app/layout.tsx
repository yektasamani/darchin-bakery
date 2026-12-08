import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { CartProvider } from "@/lib/cart-context";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const DESCRIPTION =
  "Warm, thoughtful bakes made with love. Darchin means cinnamon — warmth, comfort, and home. Small batches, made just for you.";

export const metadata: Metadata = {
  title: "Darchin Bakery — Small batch. Made to order.",
  description: DESCRIPTION,
  openGraph: {
    siteName: "Darchin Bakery",
    title: "Darchin Bakery — Small batch. Made to order.",
    description: DESCRIPTION,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Darchin Bakery — Small batch. Made to order.",
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
