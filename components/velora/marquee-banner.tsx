export default function MarqueeBanner() {
  const brands = [
    "Maison Claire",
    "Blanc Studio",
    "VELORA Atelier",
    "Classique Paris",
    "Maison Noire",
    "Maison Bleu",
    "Atelier Lumiere",
    "Noir et Or",
  ]

  return (
    <div className="py-8 bg-foreground overflow-hidden">
      <div className="animate-marquee whitespace-nowrap flex">
        {[...brands, ...brands].map((brand, index) => (
          <span
            key={`${brand}-${index}`}
            className="text-background/40 text-xs tracking-[0.4em] uppercase mx-8 inline-flex items-center gap-8"
          >
            {brand}
            <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
          </span>
        ))}
      </div>
    </div>
  )
}
