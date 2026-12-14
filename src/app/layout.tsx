import type { Metadata } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Aashutosh Goutam — ML & Software Developer",
  description:
    "Technical portfolio of Aashutosh Goutam, MCA student building Machine Learning, Hybrid RAG, Multi-Agent AI, and full-stack software systems.",
  openGraph: {
    title: "Aashutosh Goutam — ML & Software Developer",
    description:
      "Technical portfolio of Aashutosh Goutam, MCA student building Machine Learning, Hybrid RAG, Multi-Agent AI, and full-stack software systems.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aashutosh Goutam — ML & Software Developer",
    description:
      "Technical portfolio of Aashutosh Goutam, MCA student building Machine Learning, Hybrid RAG, Multi-Agent AI, and full-stack software systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#121212] font-sans text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
