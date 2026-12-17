import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aryan Vaghasiya | Generative AI & ML Engineer Portfolio",
  description:
    "Portfolio of Aryan Vaghasiya — Generative AI and ML engineer building LangGraph agents, retrieval systems and computer vision pipelines. Explore projects, internships and technical skills.",
  keywords: [
    "Aryan Vaghasiya",
    "AI Engineer",
    "Data Analyst",
    "Deep Learning",
    "NLP",
    "Computer Vision",
    "Machine Learning",
    "Portfolio",
    "Python",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Aryan Vaghasiya" }],
  creator: "Aryan Vaghasiya",
  openGraph: {
    title: "Aryan Vaghasiya | Generative AI & ML Engineer",
    description:
      "Generative AI and ML engineer specializing in AI agents, retrieval systems and computer vision.",
    type: "website",
    locale: "en_US",
    siteName: "Aryan Vaghasiya Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aryan Vaghasiya | Generative AI & ML Engineer",
    description:
      "Generative AI and ML engineer specializing in AI agents, retrieval systems and computer vision.",
    creator: "@aryanvaghsiya",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
