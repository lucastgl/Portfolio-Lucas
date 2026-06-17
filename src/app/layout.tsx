import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lucas García Lauman · Full Stack Developer",
  description:
    "Full Stack Developer and Technical PM with 3+ years of experience delivering digital products at the intersection of engineering, data, and business.",
  keywords: [
    "Full Stack Developer",
    "Tech Lead",
    "Technical PM",
    "TypeScript",
    "React",
    "Next.js",
    "AWS",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.className} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#0F172A] text-[#F8FAFC]">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
