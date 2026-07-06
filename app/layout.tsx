import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cloth Brand',
    description: 'Vote for your favorite',
    }

    export default function RootLayout({ children }: { children: React.ReactNode }) {
      return (
          <html lang="en">
                <body>{children}</body>
                    </html>
                      )
                      }