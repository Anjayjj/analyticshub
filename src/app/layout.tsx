import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LandingNavbar } from "@/components/landing/navbar";
import { LandingFooter } from "@/components/landing/footer";
import { ThemeProvider } from "@/providers/theme-provider";
import { AuthProvider } from "@/providers/auth-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    default: "AnalyticsHub - Analytics-as-a-Service Platform",
    template: "%s | AnalyticsHub",
  },
  description:
    "AnalyticsHub is a premium analytics platform that transforms your data into actionable insights. Built for modern teams.",
  keywords: [
    "analytics",
    "data analytics",
    "business intelligence",
    "dashboard",
    "reporting",
    "SaaS",
    "AnalyticsHub",
  ],
  authors: [{ name: "AnalyticsHub Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://analyticshub.io",
    siteName: "AnalyticsHub",
    title: "AnalyticsHub - Analytics-as-a-Service Platform",
    description:
      "AnalyticsHub is a premium analytics platform that transforms your data into actionable insights.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AnalyticsHub",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AnalyticsHub - Analytics-as-a-Service Platform",
    description:
      "AnalyticsHub is a premium analytics platform that transforms your data into actionable insights.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <AuthProvider>
            <div className="flex min-h-screen flex-col">
              <LandingNavbar />
              <main className="flex-1">{children}</main>
              <LandingFooter />
            </div>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
