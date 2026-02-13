"use client"

import Image from "next/image"
import { Minus, Plus, Trash2, MessageCircle } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/lib/cart-context"

export function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, totalPrice } =
    useCart()

  const handleWhatsAppOrder = () => {
    const message = items
      .map(
        (item) =>
          `${item.quantity}x ${item.product.name} - $${(item.product.price * item.quantity).toFixed(2)}`
      )
      .join("\n")

    const total = `\n\nTotal: $${totalPrice.toFixed(2)}`
    const fullMessage = `Hola! Me gustaria pedir:\n\n${message}${total}`
    const encoded = encodeURIComponent(fullMessage)
    window.open(`https://wa.me/5215620259908?text=${encoded}`, "_blank")
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent
        side="right"
        className="flex w-full flex-col border-border/50 bg-card sm:max-w-md"
      >
        <SheetHeader>
          <SheetTitle className="text-foreground">Tu Pedido</SheetTitle>
          <SheetDescription className="text-muted-foreground">
            {items.length === 0
              ? "Tu carrito esta vacio"
              : `${items.length} producto${items.length !== 1 ? "s" : ""} en tu carrito`}
          </SheetDescription>
        </SheetHeader>

        {items.length > 0 ? (
          <>
            <ScrollArea className="flex-1 -mx-6 px-6">
              <div className="flex flex-col gap-4 py-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={item.product.image || "/placeholder.svg"}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <h4 className="truncate text-sm font-semibold text-foreground">
                          {item.product.name}
                        </h4>
                        <p className="text-sm font-bold text-primary">
                          ${item.product.price * item.quantity}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7 bg-transparent"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity - 1
                            )
                          }
                          aria-label={`Disminuir cantidad de ${item.product.name}`}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-6 text-center text-sm font-medium text-foreground">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-7 w-7 bg-transparent"
                          onClick={() =>
                            updateQuantity(
                              item.product.id,
                              item.quantity + 1
                            )
                          }
                          aria-label={`Aumentar cantidad de ${item.product.name}`}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="ml-auto h-7 w-7 text-muted-foreground hover:text-destructive"
                          onClick={() => removeItem(item.product.id)}
                          aria-label={`Eliminar ${item.product.name}`}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="mt-auto">
              <Separator className="mb-4" />
              <div className="flex items-center justify-between mb-4">
                <span className="text-base font-medium text-muted-foreground">
                  Total
                </span>
                <span className="text-xl font-bold text-primary">
                  ${totalPrice}
                </span>
              </div>
              <SheetFooter className="sm:flex-col">
                <Button
                  onClick={handleWhatsAppOrder}
                  className="w-full gap-2 bg-[hsl(142,71%,45%)] text-[hsl(0,0%,100%)] hover:bg-[hsl(142,71%,38%)]"
                  size="lg"
                >
                  <MessageCircle className="h-5 w-5" />
                  Pedir por WhatsApp
                </Button>
              </SheetFooter>
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center gap-4">
            <div className="rounded-full bg-secondary p-6">
              <MessageCircle className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-center text-sm text-muted-foreground">
              Agrega productos del menu para comenzar tu pedido
            </p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
