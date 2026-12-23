import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ramesh Darak — Program Manager",
  description:
    "Portfolio of Ramesh Darak, Program Manager at Deutsche Bank with 28+ years of IT and programme delivery experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sourceSerif.variable} scroll-smooth`}
    >
      <body className="font-sans bg-[#f4f7f8] text-[#0f1f2b] antialiased selection:bg-[#0f766e]/20 selection:text-[#0f1f2b]">
        {children}
      </body>
    </html>
  );
}
