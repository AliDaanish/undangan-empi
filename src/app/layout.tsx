import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { coupleTitle, wedding } from "@/config/wedding";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-cormorant" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: ["400"], variable: "--font-pinyon" });

const title = `Undangan Pernikahan ${coupleTitle}`;
const description = `Kami mengundang Anda di pernikahan kami, ${wedding.dateLabel}.`;
const siteUrl = "https://upiregi-wedding.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { 
    title: "Undangan Pernikahan Upi & Regi",
    description: "Ahad, 20 Desember 2026 • Bandung Barat",
    url: "/",
    siteName: "Upi & Regi",
    type: "website",
    locale: "id_ID", 
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Undangan Upi & Regi",
      },] },
};
export const viewport: Viewport = { themeColor: "#800000", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${cormorant.variable} ${inter.variable} ${pinyon.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
