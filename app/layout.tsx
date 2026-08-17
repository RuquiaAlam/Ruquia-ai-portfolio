import type { Metadata } from "next";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "@fontsource/dm-mono/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ruquia Alam — AI Engineer & Senior Software Engineer",
  description:
    "Ruquia Alam builds production Generative AI systems and full-stack products that move from idea to impact.",
  keywords: [
    "Ruquia Alam",
    "AI Engineer",
    "Generative AI",
    "RAG",
    "Full Stack Engineer",
    "Next.js",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
