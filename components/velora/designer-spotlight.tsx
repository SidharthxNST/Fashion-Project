import Image from "next/image"

export default function DesignerSpotlight() {
  return (
    <section id="designers" className="py-20 lg:py-32">
      {/* Full-width editorial band */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[70vh]">
        {/* Image */}
        <div className="relative h-[50vh] lg:h-auto overflow-hidden">
          <Image
            src="/images/designer-spotlight.jpg"
            alt="Designer atelier spotlight"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-foreground/10" />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center px-8 lg:px-20 py-16 lg:py-20 bg-foreground">
          <p className="text-accent text-xs tracking-[0.4em] uppercase mb-6">
            Designer Spotlight
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-background tracking-[0.05em] leading-tight mb-6">
            The Vision of
            <br />
            <span className="italic">Maison Claire</span>
          </h2>
          <p className="text-background/50 text-sm leading-relaxed max-w-md mb-4">
            Renowned for redefining modern femininity through architectural silhouettes and
            luxurious fabrications, Maison Claire&apos;s SS26 collection draws
            inspiration from the golden hour light of the French Riviera.
          </p>
          <p className="text-background/50 text-sm leading-relaxed max-w-md mb-10">
            Each piece is meticulously handcrafted in their Parisian atelier, where
            tradition meets contemporary vision. The collection features cascading
            silks, sculptural tailoring, and the brand&apos;s signature champagne gold
            hardware.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-3 text-accent text-xs tracking-[0.3em] uppercase group"
          >
            <span className="gold-underline">Explore the Collection</span>
            <svg
              width="20"
              height="8"
              viewBox="0 0 20 8"
              fill="none"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              <path
                d="M19.354 4.354a.5.5 0 000-.708L16.172.464a.5.5 0 10-.707.708L18.293 4l-2.828 2.828a.5.5 0 10.707.708l3.182-3.182zM0 4.5h19.001v-1H0v1z"
                fill="currentColor"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
