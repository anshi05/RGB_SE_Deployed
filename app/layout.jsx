/**
 * @file app/layout.jsx
 * @author Anshi 
 * @description Root layout component for the RGB Image Rescaler application.
 * @lastUpdated 2025-10-21
 */

import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { Icon } from "lucide-react"
import { Suspense } from "react"
import dynamic from "next/dynamic"

const ClientLayout = dynamic(() => import("./ClientLayout"), { ssr: false })

export const metadata = {
  title: "RGB Image Rescaler",
  description: "Resize and optimize RGB images with ease.",
  icons: {
    icon: "/logo.png", 
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${GeistSans.className} ${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <Suspense fallback={<div>Loading...</div>}>
          <ClientLayout>{children}</ClientLayout>
        </Suspense>
      </body>
    </html>
  )
}
