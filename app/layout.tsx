import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Shreyash Moon — Front-End Developer & Graphic Designer",
  description:
    "Portfolio of Shreyash Moon, B.Tech Computer Science and Engineering student at Government College of Engineering, Nagpur. Front-end developer interested in AI, ML and LLMs, and graphic designer creating posters, banners and promotional material. Open to internships.",
  keywords: [
    "Shreyash Moon",
    "front-end developer",
    "graphic designer",
    "React",
    "Next.js",
    "portfolio",
    "Nagpur",
  ],
  authors: [{ name: "Shreyash Moon" }],
  openGraph: {
    title: "Shreyash Moon — Front-End Developer & Graphic Designer",
    description:
      "Two profiles, one person: front-end development with AI/ML curiosity, and graphic design that gets printed. Open to internships.",
    type: "website",
    images: [{ url: "/images/portrait.png", alt: "Shreyash Moon" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shreyash Moon — Front-End Developer & Graphic Designer",
    description:
      "Front-end developer and graphic designer. Open to internships.",
    images: ["/images/portrait.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${mono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}