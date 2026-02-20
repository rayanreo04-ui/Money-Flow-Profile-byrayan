import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Money Flow Profile - LuxAlgo | أدوات التداول الاحترافية",
  description: "احصل على Money Flow Profile مجاناً! أداة احترافية تكشف تدفق الأموال الذكية في السوق. متوافق مع TradingView و MetaTrader.",
  keywords: ["Money Flow Profile", "LuxAlgo", "تداول", "تحليل فني", "TradingView", "MetaTrader", "InfinityRSI", "مؤشرات"],
  authors: [{ name: "Infinity Algo Academy" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Money Flow Profile - LuxAlgo | مجاني 100%",
    description: "أداة التداول الاحترافية التي تكشف تدفق الأموال الذكية في السوق - احصل عليها مجاناً!",
    url: "https://infinityalgoacademy.net",
    siteName: "Infinity Algo Academy",
    type: "website",
    images: ["/money-flow-profile.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Money Flow Profile - LuxAlgo",
    description: "أداة التداول الاحترافية مجاناً!",
    images: ["/money-flow-profile.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
