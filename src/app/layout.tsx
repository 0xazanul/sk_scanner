import type { Metadata } from "next";
import { Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { PageTransition } from "@/components/theme/page-transition";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QaslyLabs - Independent Security Research Lab",
  description: "Find vulnerabilities in vibe-coded apps with minimal, powerful workflows. There are vulnerabilities in the code that has been written and in the code that hasn't been written yet.",
  keywords: "security, vulnerability scanner, penetration testing, web security, subdomain discovery",
  authors: [{ name: "QaslyLabs" }],
  creator: "QaslyLabs",
  publisher: "QaslyLabs",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://qaslylabs.com",
    title: "QaslyLabs - Independent Security Research Lab",
    description: "Find vulnerabilities in vibe-coded apps with minimal, powerful workflows.",
    siteName: "QaslyLabs",
  },
  twitter: {
    card: "summary_large_image",
    title: "QaslyLabs - Independent Security Research Lab",
    description: "Find vulnerabilities in vibe-coded apps with minimal, powerful workflows.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <PageTransition>{children}</PageTransition>
        </ThemeProvider>
      </body>
    </html>
  );
}
