"use client"

import type { CardData, Connection } from "@/app/page"

interface ConnectionLinesProps {
  cards: CardData[]
  connections: Connection[]
}

export function ConnectionLines({ cards, connections }: ConnectionLinesProps) {
  const getCardCenter = (cardId: string) => {
    const card = cards.find((c) => c.id === cardId)
    if (!card) return { x: 0, y: 0 }
    return {
      x: card.position.x + 160, // Half of card width (320px / 2)
      y: card.position.y + 150, // Approximate center height
    }
  }

  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full">
      <defs>
        <marker
          id="arrowhead"
          markerWidth="12"
          markerHeight="12"
          refX="10"
          refY="4"
          orient="auto"
          className="fill-primary"
        >
          <polygon points="0 0, 12 4, 0 8" className="drop-shadow-lg" />
        </marker>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
          <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="1" />
        </linearGradient>
      </defs>
      {connections.map((conn, index) => {
        const from = getCardCenter(conn.from)
        const to = getCardCenter(conn.to)
        const midX = (from.x + to.x) / 2
        const midY = (from.y + to.y) / 2

        const distance = Math.sqrt(Math.pow(to.x - from.x, 2) + Math.pow(to.y - from.y, 2))
        const curveOffset = Math.min(distance * 0.3, 100)

        return (
          <g key={`${conn.from}-${conn.to}-${index}`}>
            <path
              d={`M ${from.x} ${from.y} Q ${midX} ${midY - curveOffset} ${to.x} ${to.y}`}
              stroke="hsl(var(--primary))"
              strokeWidth="12"
              fill="none"
              className="opacity-10 blur-sm transition-all duration-200"
              strokeLinecap="round"
            />
            <path
              d={`M ${from.x} ${from.y} Q ${midX} ${midY - curveOffset} ${to.x} ${to.y}`}
              stroke="url(#lineGradient)"
              strokeWidth="3.5"
              fill="none"
              markerEnd="url(#arrowhead)"
              className="transition-all duration-200 drop-shadow-md"
              strokeLinecap="round"
            />
          </g>
        )
      })}
    </svg>
  )
}
