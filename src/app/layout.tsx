import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { HolidayTheme } from "@/holiday/HolidayTheme";
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ayushkdev.vercel.app"),
  title: "Ayush Kumar | Software Engineer",
  description:
    "Software engineer working on AI/ML and full-stack products. Builder of Crate and Chitter, Samsung PRISM R&D intern, 2x hackathon winner.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "256x256" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
  openGraph: {
    title: "Ayush Kumar | Software Engineer",
    description:
      "AI/ML and full-stack engineer. Builder of Crate and Chitter, Samsung PRISM R&D intern, 2x hackathon winner.",
    type: "website",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayush Kumar | Software Engineer",
    description: "AI/ML and full-stack engineer. Builder of Crate and Chitter.",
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col dark:bg-black dark:text-zinc-50 transition-colors duration-300">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScrollProvider />
          {children}
          {/* Seasonal decorations. To remove: set HOLIDAY_THEME to "off" in src/holiday/config.ts */}
          <HolidayTheme />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
