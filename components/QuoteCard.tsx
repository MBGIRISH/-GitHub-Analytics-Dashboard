'use client'

import { useEffect, useState } from 'react'
import { DevQuote, getRandomQuote } from '@/lib/constants'

export default function QuoteCard() {
  const [quote, setQuote] = useState<DevQuote | null>(null)

  useEffect(() => {
    setQuote(getRandomQuote())
  }, [])

  if (!quote) return null

  return (
    <div className="bg-gradient-to-br from-accent to-card border border-card-border rounded-lg p-8 shadow-lg">
      <div className="flex items-start gap-4">
        <div className="text-4xl">💡</div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-foreground mb-3">
            Random Dev Quote
          </h3>
          <p className="text-foreground italic text-lg leading-relaxed mb-4">
            "{quote.text}"
          </p>
          <p className="text-muted text-sm">— {quote.author}</p>
        </div>
      </div>
    </div>
  )
}
