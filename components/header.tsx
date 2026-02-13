"use client"

import { ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/lib/cart-context"

export function Header() {
  const { totalItems, setIsOpen } = useCart()

  return (
    <Button
      variant="outline"
      size="icon"
      className="fixed top-4 right-4 z-50 h-12 w-12 rounded-full border-border/60 bg-secondary/80 text-foreground shadow-lg backdrop-blur-md hover:bg-secondary hover:text-primary"
      onClick={() => setIsOpen(true)}
      aria-label={`Abrir carrito, ${totalItems} productos`}
    >
      <ShoppingBag className="h-5 w-5" />
      {totalItems > 0 && (
        <Badge className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center p-0 text-[10px]">
          {totalItems}
        </Badge>
      )}
    </Button>
  )
}
