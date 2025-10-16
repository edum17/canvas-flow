"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Link2 } from "lucide-react"
import type { CardData } from "@/app/page"

interface CanvasCardProps {
  card: CardData
  onMouseDown: (e: React.MouseEvent, cardId: string) => void
  onOpenModal: (card: CardData) => void
  onConnect: (cardId: string) => void
  isConnecting: boolean
  isConnectable: boolean
  isDragging: boolean
}

export function CanvasCard({
  card,
  onMouseDown,
  onOpenModal,
  onConnect,
  isConnecting,
  isConnectable,
  isDragging,
}: CanvasCardProps) {
  return (
    <Card
      className={`absolute w-80 cursor-move select-none transition-shadow duration-150 hover:shadow-lg hover:shadow-primary/10 ${
        isConnecting ? "border-primary ring-2 ring-primary/20 shadow-lg shadow-primary/20" : ""
      } ${isConnectable ? "border-accent ring-2 ring-accent/20 shadow-lg shadow-accent/20" : ""} ${
        isDragging ? "shadow-2xl shadow-primary/30 scale-[1.02]" : ""
      }`}
      style={{
        left: `${card.position.x}px`,
        top: `${card.position.y}px`,
        transition: isDragging ? "box-shadow 0.15s, transform 0.15s" : "all 0.15s",
      }}
      onMouseDown={(e) => onMouseDown(e, card.id)}
    >
      <CardHeader>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-3xl">{card.icon}</div>
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation()
              onConnect(card.id)
            }}
            className={`h-9 w-9 transition-all ${isConnecting ? "bg-primary text-primary-foreground scale-110 shadow-lg" : ""} ${
              isConnectable ? "bg-accent text-accent-foreground animate-pulse scale-110 shadow-lg" : ""
            }`}
            title={isConnecting ? "Conectando... Selecciona otra card" : "Conectar con otra card"}
          >
            <Link2 className="h-5 w-5" />
          </Button>
        </div>
        <CardTitle className="font-sans text-xl text-card-foreground">{card.title}</CardTitle>
        <CardDescription className="font-sans leading-relaxed text-muted-foreground">
          {card.description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="inline-flex items-center rounded-full bg-secondary px-3 py-1 font-sans text-sm text-secondary-foreground">
          {card.category}
        </div>
      </CardContent>
      <CardFooter>
        <Button
          variant="ghost"
          className="group/button w-full justify-between font-sans text-muted-foreground transition-colors hover:text-foreground"
          onClick={(e) => {
            e.stopPropagation()
            onOpenModal(card)
          }}
        >
          Ver Detalles
          <ArrowRight className="h-4 w-4 transition-transform group-hover/button:translate-x-1" />
        </Button>
      </CardFooter>
    </Card>
  )
}
