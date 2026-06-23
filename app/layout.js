import './globals.css'

export const metadata = {
  title: 'Muhammad Tayyab Maqsood | Full Stack Developer',
  description: 'Full Stack MERN Developer with 4+ years experience. React, Next.js, Node.js, TypeScript, MongoDB.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
