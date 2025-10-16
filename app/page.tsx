"use client"

import type React from "react"

import { useState, useRef } from "react"
import { CanvasCard } from "@/components/canvas-card"
import { CardModal } from "@/components/card-modal"
import { ConnectionLines } from "@/components/connection-lines"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export interface CardData {
  id: string
  title: string
  description: string
  category: string
  content: string
  icon: string
  position: { x: number; y: number }
}

export interface Connection {
  from: string
  to: string
}

const initialCards: CardData[] = [
  {
    id: "1",
    title: "Next.js Starter",
    description: "Get started with Next.js and React in seconds.",
    category: "Framework",
    content:
      "A Next.js App Router template configured with cookie-based auth using Supabase, TypeScript and Tailwind CSS. Perfect for building modern web applications with server-side rendering and static generation.",
    icon: "⚡",
    position: { x: 100, y: 100 },
  },
  {
    id: "2",
    title: "AI Chatbot",
    description: "A full-featured, hackable Next.js AI chatbot built by Vercel.",
    category: "AI",
    content:
      "An open-source AI chatbot app template built with Next.js, the Vercel AI SDK, OpenAI, and Supabase. Features include streaming responses, chat history, and user authentication.",
    icon: "🤖",
    position: { x: 500, y: 100 },
  },
  {
    id: "3",
    title: "E-commerce Store",
    description: "High-performance e-commerce template with Stripe integration.",
    category: "Commerce",
    content:
      "The all-in-one starter kit for high-performance e-commerce sites. Features include product catalog, shopping cart, checkout with Stripe, and order management.",
    icon: "🛍️",
    position: { x: 900, y: 100 },
  },
  {
    id: "4",
    title: "Admin Dashboard",
    description: "Tailwind CSS, Postgres, and Auth set up.",
    category: "Dashboard",
    content:
      "A comprehensive admin dashboard template with authentication, database integration, and beautiful UI components. Includes charts, tables, and form components.",
    icon: "📊",
    position: { x: 100, y: 450 },
  },
  {
    id: "5",
    title: "Blog Platform",
    description: "Simple, powerful and flexible markdown-powered blog.",
    category: "Content",
    content:
      "A modern blog platform built with Next.js and MDX. Features include markdown support, syntax highlighting, SEO optimization, and RSS feed generation.",
    icon: "✍️",
    position: { x: 500, y: 450 },
  },
  {
    id: "6",
    title: "Portfolio Site",
    description: "Showcase your work with a beautiful portfolio.",
    category: "Portfolio",
    content:
      "A stunning portfolio template to showcase your projects and skills. Includes project galleries, about section, contact form, and smooth animations.",
    icon: "🎨",
    position: { x: 900, y: 450 },
  },
]

export default function Home() {
  const [cards, setCards] = useState<CardData[]>(initialCards)
  const [connections, setConnections] = useState<Connection[]>([
    { from: "1", to: "2" },
    { from: "2", to: "3" },
    { from: "4", to: "5" },
  ])
  const [selectedCard, setSelectedCard] = useState<CardData | null>(null)
  const [connectingFrom, setConnectingFrom] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [draggedCardId, setDraggedCardId] = useState<string | null>(null)
  const canvasRef = useRef<HTMLDivElement>(null)
  const animationFrameRef = useRef<number | null>(null)
  const lastMousePosition = useRef({ x: 0, y: 0 })

  const handleCardMouseDown = (e: React.MouseEvent, cardId: string) => {
    if ((e.target as HTMLElement).closest("button")) return

    const card = cards.find((c) => c.id === cardId)
    if (!card) return

    setIsDragging(true)
    setDraggedCardId(cardId)

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    setDragOffset({
      x: e.clientX - rect.left - card.position.x,
      y: e.clientY - rect.top - card.position.y,
    })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    lastMousePosition.current = { x: e.clientX, y: e.clientY }

    if (!isDragging || !draggedCardId) return

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }

    animationFrameRef.current = requestAnimationFrame(() => {
      const canvas = canvasRef.current
      if (!canvas) return

      const rect = canvas.getBoundingClientRect()
      const x = lastMousePosition.current.x - rect.left - dragOffset.x
      const y = lastMousePosition.current.y - rect.top - dragOffset.y

      setCards((prevCards) =>
        prevCards.map((card) =>
          card.id === draggedCardId ? { ...card, position: { x: Math.max(0, x), y: Math.max(0, y) } } : card,
        ),
      )
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    setDraggedCardId(null)
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
      animationFrameRef.current = null
    }
  }

  const handleStartConnection = (cardId: string) => {
    if (connectingFrom === cardId) {
      setConnectingFrom(null)
    } else if (connectingFrom) {
      const connectionExists = connections.some(
        (conn) =>
          (conn.from === connectingFrom && conn.to === cardId) || (conn.from === cardId && conn.to === connectingFrom),
      )
      if (!connectionExists) {
        setConnections((prev) => [...prev, { from: connectingFrom, to: cardId }])
      }
      setConnectingFrom(null)
    } else {
      setConnectingFrom(cardId)
    }
  }

  const handleOpenModal = (card: CardData) => {
    setSelectedCard(card)
  }

  const handleCloseModal = () => {
    setSelectedCard(null)
  }

  return (
    <main className="h-screen overflow-hidden bg-background">
      <div className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
        <div>
          <h1 className="font-sans text-xl font-bold text-foreground">Canvas Flow</h1>
          <p className="font-sans text-sm text-muted-foreground">Arrastra las cards y conéctalas entre sí</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Plus className="h-4 w-4" />
            Nueva Card
          </Button>
          {connectingFrom && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setConnectingFrom(null)}
              className="gap-2 border-primary text-primary"
            >
              Cancelar Conexión
            </Button>
          )}
        </div>
      </div>

      <div
        ref={canvasRef}
        className="relative h-[calc(100vh-4rem)] w-full overflow-auto bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255_/_0.05)_1px,transparent_0)] [background-size:40px_40px]"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <ConnectionLines cards={cards} connections={connections} />

        {cards.map((card) => (
          <CanvasCard
            key={card.id}
            card={card}
            onMouseDown={handleCardMouseDown}
            onOpenModal={handleOpenModal}
            onConnect={handleStartConnection}
            isConnecting={connectingFrom === card.id}
            isConnectable={!!connectingFrom && connectingFrom !== card.id}
            isDragging={isDragging && draggedCardId === card.id}
          />
        ))}
      </div>

      <CardModal card={selectedCard} isOpen={!!selectedCard} onClose={handleCloseModal} />
    </main>
  )
}
