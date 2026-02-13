import { CartProvider } from "@/lib/cart-context"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { MenuSection } from "@/components/menu-section"
import { CartDrawer } from "@/components/cart-drawer"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <MenuSection />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  )
}
