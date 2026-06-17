import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { CustomCursor } from "@/components/CustomCursor";
import { RecruiterToggle } from "@/components/RecruiterToggle";
import { RecruiterProvider } from "@/context/RecruiterContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anubhav | Web Developer & AI/ML Engineer",
  description:
    "Portfolio of Anubhav, B.Tech CSE student at BVCOE Delhi (2027). Specializing in building premium web applications and Explainable AI (XAI) security platforms.",
  keywords: [
    "Anubhav",
    "Explainable AI",
    "XAI",
    "Machine Learning",
    "Computer Science",
    "B.Tech CSE",
    "Next.js Developer",
    "React",
    "BVCOE",
  ],
  authors: [{ name: "Anubhav" }],
  openGraph: {
    title: "Anubhav | Web Developer & AI/ML Engineer",
    description:
      "Portfolio of Anubhav. Specialized in Machine Learning, XAI, and Next.js full-stack systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-[#0a0a0a] text-[#f0f0f0] min-h-screen relative overflow-x-hidden font-sans`}
      >
        <RecruiterProvider>
          <CustomCursor />
          <RecruiterToggle />
          <Header />
          <main>{children}</main>
        </RecruiterProvider>
      </body>
    </html>
  );
}
