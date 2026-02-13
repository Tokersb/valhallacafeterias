"use client"

import { useEffect, useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProductCard } from "@/components/product-card"
import { SAMPLE_PRODUCTS, categories, type Product } from "@/lib/products"

export function MenuSection() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Swap this with a fetch() call when your API is ready:
    // const res = await fetch("/api/products")
    // const data = await res.json()
    // setProducts(data)
    setProducts(SAMPLE_PRODUCTS)
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <section id="menu" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] text-primary">
            Nuestras Especialidades
          </p>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            El Menu
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-80 animate-pulse rounded-xl bg-secondary"
            />
          ))}
        </div>
      </section>
    )
  }

  return (
    <section id="menu" className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="mb-12 text-center">
        <p className="mb-2 text-sm font-medium uppercase tracking-[0.3em] text-primary">
          Nuestras Especialidades
        </p>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          El Menu
        </h2>
      </div>

      <Tabs defaultValue="Desayunos" className="w-full">
        <div className="sticky top-0 z-30 -mx-4 bg-background/90 px-4 py-4 backdrop-blur-md lg:-mx-8 lg:px-8">
          <TabsList className="mx-auto flex w-full max-w-2xl flex-nowrap overflow-x-auto bg-secondary">
            {categories.map((cat) => (
              <TabsTrigger
                key={cat.id}
                value={cat.id}
                className="shrink-0 px-4 text-xs font-medium data-[state=active]:bg-primary data-[state=active]:text-primary-foreground sm:text-sm"
              >
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {categories.map((cat) => (
          <TabsContent key={cat.id} value={cat.id}>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products
                .filter((p) => p.category === cat.id)
                .map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  )
}
