import type { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Zyphr | Creative Visual Data Boutique",
  description:
    "We build interfaces, tools, dashboards, and beautiful diagrams to help your team unlock insights and decisions from their most important data.",
  icons: {
    icon: [
      { url: "/images/favicons/favicon-32x32.png", sizes: "32x32" },
      { url: "/images/favicons/favicon-16x16.png", sizes: "16x16" },
    ],
    apple: "/images/favicons/apple-touch-icon.png",
  },
  manifest: "/images/favicons/site.webmanifest",
  openGraph: { images: ["/images/social-preview.png"] },
}

const inter = Inter({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", inter.variable)}
    >
      <body>
        <ThemeProvider defaultTheme="dark" enableSystem={false}>{children}</ThemeProvider>
      </body>
    </html>
  )
}
