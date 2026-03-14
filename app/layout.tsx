import QueryProvider from "@/providers/query-provider"
import "./globals.css"
import { Rethink_Sans } from "next/font/google"

const rethinkSans = Rethink_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rethink",
})

export const metadata = {
  title: "AI DSA Tutor",
  description: "Learn DSA with AI powered tutor",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={rethinkSans.className}>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  )
}