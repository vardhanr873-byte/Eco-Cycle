import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import Chatbot from "@/components/Chatbot";


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EcoCycle Plastics | Premium Circular Economy",
  description: "An AI-powered ecosystem designed to make recycling effortless, profitable, and infinitely scalable.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <LoadingScreen />
        <Navbar />
        
        <main className="flex-grow relative z-10">
          {children}
        </main>
        
        <Chatbot />
        <Footer />
      </body>
    </html>
  );
}
