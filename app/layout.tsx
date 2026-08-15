import type { Metadata } from "next"
import StopkaShipp from "@/components/StopkaShipp"
import "./globals.css"

export const metadata: Metadata = {
  title: "Wąż — gra zręcznościowa",
  description: "Klasyczna gra w węża na canvasie: steruj strzałkami, zbieraj punkty i pobij swój rekord.",
  openGraph: {
    title: "Wąż — gra zręcznościowa",
    description: "Klasyczna gra w węża na canvasie: steruj strzałkami, zbieraj punkty i pobij swój rekord.",
  },
}

export default function GlownyUklad({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body className="flex min-h-screen flex-col">
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-8">{children}</main>
        <StopkaShipp />
      </body>
    </html>
  )
}
