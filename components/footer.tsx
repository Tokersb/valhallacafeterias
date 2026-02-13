export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-card">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-10 text-center lg:px-8">
        <div className="flex items-center gap-2">
          <svg
            viewBox="0 0 32 32"
            fill="none"
            className="h-6 w-6 text-primary"
            aria-hidden="true"
          >
            <path
              d="M16 2L20 10L28 12L22 18L24 26L16 22L8 26L10 18L4 12L12 10L16 2Z"
              fill="currentColor"
            />
          </svg>
          <span className="text-sm font-bold tracking-tight text-foreground">
            Valhalla Coffee
          </span>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Specialty coffee con alma nordica. Abierto de lunes a domingo, 7:00 AM
          - 10:00 PM.
        </p>
        <Separator />
        <p className="text-xs text-muted-foreground">
          {'2026 Valhalla Coffee. Todos los derechos reservados.'}
        </p>
      </div>
    </footer>
  )
}

function Separator() {
  return <div className="h-px w-16 bg-border" />
}
