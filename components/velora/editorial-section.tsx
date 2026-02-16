import Image from "next/image"

const editorials = [
  {
    title: "The New Power Dressing",
    subtitle: "How modern tailoring is reshaping the boardroom",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-02-16%20at%2012.37.07%E2%80%AFAM-8seqTK4N5ocifNowS0YbEkeFIW2tvv.png",
    category: "Style Guide",
  },
  {
    title: "Riviera Dreams",
    subtitle: "Champagne, silk, and the art of effortless luxury",
    image: "/images/editorial-2.jpg",
    category: "Editorial",
  },
  {
    title: "Monochrome Mastery",
    subtitle: "The timeless appeal of a perfectly crafted suit",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-02-16%20at%201.21.53%E2%80%AFAM-OXMp4BiY3Q8wcN0O7079yg30suAj7k.png",
    category: "Trend Report",
  },
]

export default function EditorialSection() {
  return (
    <section id="editorial" className="px-6 lg:px-12 py-20 lg:py-32">
      {/* Section Header */}
      <div className="text-center mb-16 max-w-7xl mx-auto">
        <p className="text-accent text-xs tracking-[0.4em] uppercase mb-3">
          From The Magazine
        </p>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl tracking-[0.05em] text-foreground">
          The Edit
        </h2>
      </div>

      {/* Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
        {editorials.map((editorial, index) => (
          <a
            key={editorial.title}
            href="#"
            className={`group cursor-pointer ${
              index === 1 ? "md:-mt-8" : ""
            }`}
          >
            {/* Image */}
            <div className="relative aspect-[3/4] overflow-hidden mb-5">
              <Image
                src={editorial.image}
                alt={editorial.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-all duration-500" />
            </div>

            {/* Content */}
            <p className="text-accent text-[10px] tracking-[0.3em] uppercase mb-2">
              {editorial.category}
            </p>
            <h3 className="font-serif text-xl lg:text-2xl text-foreground tracking-wide mb-2 group-hover:text-accent transition-colors">
              {editorial.title}
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {editorial.subtitle}
            </p>
          </a>
        ))}
      </div>
    </section>
  )
}
