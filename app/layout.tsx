import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Prompt Token Cost Calculator — Know Your AI Costs Before You Pay',
  description: 'Pre-calculate token costs across OpenAI, Anthropic, and Google AI models. Real-time estimates, usage tracking, and spending analytics for AI developers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0b79c3ee-14d2-44c0-9871-ad549db4b451"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
