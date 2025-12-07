import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/cursor";
import Navbar from "@/components/navbar";

type RootLayoutProps = {
  children: React.ReactNode;
};

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Ridha Foods | UMKM Kuliner",
  description: "Toko online UMKM makanan rumahan dengan bantuan AI untuk memilih menu terbaik.",
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body className="bg-dark text-white min-h-screen font-body antialiased">
        <Cursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
