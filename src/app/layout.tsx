import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Agarwoodstore - Big Supplier Agarwood From Indonesia",
  description: "Agarwoodstore clone",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main style={{ minHeight: '60vh', padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
