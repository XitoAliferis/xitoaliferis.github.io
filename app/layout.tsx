import type { Metadata } from "next"
import type { ReactNode } from "react"
import "./globals.css"

const description =
  "Xristopher Aliferis studies natural language processing in the thesis-based Computer Science MMath at Waterloo. Papers, software, teaching and engineering experience."

export const metadata: Metadata = {
  metadataBase: new URL("https://xitoaliferis.github.io"),
  title: "Xristopher Aliferis | Computer Science at Waterloo",
  description,
  openGraph: {
    title: "Xristopher Aliferis",
    description,
    type: "website",
    url: "/",
  },
  icons: { icon: "/favicon.ico" },
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
