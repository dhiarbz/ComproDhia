import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Dhia Tawakalna - Machine Learning Engineer",
  description:
    "Portfolio of Dhia Tawakalna, a passionate Machine Learning Engineer student specializing in Python, TensorFlow, and data science projects.",
  keywords: ["Machine Learning", "Data Science", "Python", "TensorFlow", "Portfolio", "Engineer"],
  authors: [{ name: "Dhia Tawakalna" }],
  creator: "Dhia Tawakalna",
  openGraph: {
    title: "Dhia Tawakalna - Machine Learning Engineer",
    description: "Portfolio showcasing machine learning projects and expertise",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhia Tawakalna - Machine Learning Engineer",
    description: "Portfolio showcasing machine learning projects and expertise",
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: "Next.js",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
