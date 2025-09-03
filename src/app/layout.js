import './globals.css'
import Link from 'next/link'

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav style={{ padding: 16 }}>
          <Link href="/">Home</Link> | <Link href="/memo">Memo</Link> | <Link href="/lazy">Lazy</Link>
        </nav>
        <main style={{ padding: 16 }}>{children}</main>
      </body>
    </html>
  )
}
