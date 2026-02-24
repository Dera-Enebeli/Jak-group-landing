import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "J.A.K Group | Energy for Tomorrow",
  description: "J.A.K Group is committed to turning Energy into Opportunity. Building an Energy Business for the Future through Ethical Practices and Innovative Solutions.",
  keywords: ["energy", "renewable energy", "trading", "logistics", "telecommunication", "commodities", "Nigeria"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
