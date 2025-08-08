import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Ambassador Dashboard",
  description: "UI-only demo",
    generator: 'v0.dev'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className="min-h-screen font-sans text-grayMedium antialiased"
        style={{
          // layered background for depth (subtle)
          background:
            "radial-gradient(1200px 600px at -10% -20%, #d6c5bf22 0%, transparent 60%), radial-gradient(900px 500px at 120% 0%, #adb2c622 0%, transparent 55%), linear-gradient(#f8f9fa, #ffffff)",
        }}
      >
        {children}
      </body>
    </html>
  )
}
