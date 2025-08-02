import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Toaster } from "sonner"  // ✅ Updated import

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Intern Portal",
  description: "Elevate your internship experience",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Toaster /> {/* ✅ Now using sonner's Toaster */}
      </body>
    </html>
  )
}
