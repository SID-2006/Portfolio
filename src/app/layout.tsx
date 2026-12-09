import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ChapterNavigation, Footer } from "@/components/layout";
import { CustomCursor, MotionProvider } from "@/components/motion";
import { SITE_CONFIG } from "@/lib/site";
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
  title: SITE_CONFIG.pageTitle,
  description: SITE_CONFIG.description,
  openGraph: {
    title: SITE_CONFIG.pageTitle,
    description: SITE_CONFIG.description,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: SITE_CONFIG.pageTitle,
    description: SITE_CONFIG.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <MotionProvider>
          <CustomCursor />
          <div
            aria-hidden="true"
            className="archive-grain pointer-events-none fixed inset-0 z-50 opacity-[0.035]"
          />
          <ChapterNavigation />
          <main className="flex-1 lg:pl-60">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
