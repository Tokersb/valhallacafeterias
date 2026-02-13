import { MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
      <img
        src="/images/hero-coffee.jpg"
        alt="Valhalla Coffee - ambiente oscuro y elegante"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-background/85" />

      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-16 text-center">
        {/* Logo */}
        <div className="mb-8 flex items-center justify-center">
          <img
            src="https://i.postimg.cc/YCfK884Q/Rg_Lg_Blc_Valhalla.png"
            alt="Valhalla Coffee logo"
            className="h-50 w-auto"
          />
        </div>

        {/* Brand name */}
        <h1 className="text-balance font-serif text-5xl font-bold tracking-tight text-primary md:text-6xl lg:text-7xl">
        Gloria en cada taza
        </h1>

        {/* Slogan */}
        <p className="mt-4 text-pretty font-serif text-xl italic text-secondary-foreground md:text-2xl">
        Nutrición digna de los dioses. Entrena como bestia, come como rey.
        </p>

        {/* Address */}
        <div className="mt-6 flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-4 w-4 shrink-0" />
          <span className="text-sm">CALLE IXCHEL MANZANA 004, SANTA CATARINA YECAHUIZOTL, 56619 VALLE DE CHALCO SOLIDARIDAD, MEX</span>
        </div>

        {/* CTA */}
        <div className="mt-10">
          <Button
            size="lg"
            className="rounded-full px-10 text-base font-semibold"
            asChild
          >
            <a href="#menu">Ver Menu</a>
          </Button>
        </div>
      </div>
    </section>
  )
}
