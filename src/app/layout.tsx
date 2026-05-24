import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Abdallah — Développeur Full-Stack",
  description: "Portfolio de Abdallah, développeur Full-Stack spécialisé TypeScript, React, Next.js. Entreprise halal by design.",
  openGraph: {
    title: "Abdallah — Développeur Full-Stack",
    description: "Logiciels utiles, éthiques et durables.",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${geist.className} bg-white text-gray-900 antialiased`}>
        {children}
      </body>
    </html>
  )
}
