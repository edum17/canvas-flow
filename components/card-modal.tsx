"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ExternalLink, X } from "lucide-react"
import type { CardData } from "@/app/page"

interface CardModalProps {
  card: CardData | null
  isOpen: boolean
  onClose: () => void
}

export function CardModal({ card, isOpen, onClose }: CardModalProps) {
  if (!card) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-card text-card-foreground">
        <DialogHeader>
          <div className="mb-4 flex items-start justify-between">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-secondary text-4xl">
              {card.icon}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          <DialogTitle className="font-sans text-3xl font-bold text-card-foreground text-balance">
            {card.title}
          </DialogTitle>
          <DialogDescription className="font-sans text-base leading-relaxed text-muted-foreground text-pretty">
            {card.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div>
            <h3 className="mb-2 font-sans text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Categoría
            </h3>
            <div className="inline-flex items-center rounded-full bg-secondary px-4 py-2 font-sans text-sm font-medium text-secondary-foreground">
              {card.category}
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-sans text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Descripción Completa
            </h3>
            <p className="font-sans leading-relaxed text-card-foreground text-pretty">{card.content}</p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button className="flex-1 gap-2 font-sans">
              <ExternalLink className="h-4 w-4" />
              Ver Template
            </Button>
            <Button variant="outline" className="flex-1 font-sans bg-transparent">
              Clonar Proyecto
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
