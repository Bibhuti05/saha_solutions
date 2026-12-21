import type { Metadata, Viewport } from "next";
import { Sansation } from "next/font/google";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const sansation = Sansation({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-sansation",
  display: "swap",
});

const pageTitle =
  "SAHA SOLUTIONS — AI Automations, APIs & Agents for Local Business";

export const metadata: Metadata = {
  title: {
    default: pageTitle,
    template: "%s | SAHA SOLUTIONS",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  keywords: [
    "AI automation for small business",
    "AI agents for local business",
    "custom API development",
    "n8n workflows",
    "LangGraph agents",
    "FastAPI development",
    "workflow automation agency",
    "Saha Solutions",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: siteConfig.name,
    title: pageTitle,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#040a07",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sansation.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
