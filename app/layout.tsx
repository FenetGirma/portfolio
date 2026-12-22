import type React from "react"
import type { Metadata } from "next"
import { Arimo } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"

const brolimo = Arimo({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-brolimo",
})

const description = "Full stack developer in Addis Ababa, building engaging and intuitive web experiences."

export const metadata: Metadata = {
  metadataBase: new URL("https://fenetgirma.vercel.app"),
  title: "Fenet Girma",
  description,
  openGraph: {
    title: "Fenet Girma | Full Stack Developer",
    description,
    url: "/",
    siteName: "Fenet Girma",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
      { url: "/favicon.ico", sizes: "48x48" },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${brolimo.variable} ${GeistMono.variable}`}>
        <Suspense fallback={null}>
          {children}
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
