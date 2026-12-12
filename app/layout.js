import './globals.css'
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: 'MO-211 Simulator',
  description: 'Excel MOS Certification Simulator',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="relative z-10">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
