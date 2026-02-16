"use client"

import Image from "next/image"

const categories = [
  {
    name: "Ready-to-Wear",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-02-16%20at%2012.36.54%E2%80%AFAM-haXytrma2cV2XHPFHQJVO0hFafKxBW.png",
    count: "248 Pieces",
  },
  {
    name: "Evening Wear",
    image: "/images/editorial-1.jpg",
    count: "156 Pieces",
  },
  {
    name: "Power Suiting",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202026-02-16%20at%201.21.53%E2%80%AFAM-OXMp4BiY3Q8wcN0O7079yg30suAj7k.png",
    count: "189 Pieces",
  },
]

export default function CategoriesSection() {
  return (
    <section className="px-6 lg:px-12 py-20 lg:py-32">
      {/* Section Header */}
      <div className="text-center mb-16">
        <p className="text-accent text-xs tracking-[0.4em] uppercase mb-3">
          Curated For You
        </p>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl tracking-[0.05em] text-foreground">
          Shop by Category
        </h2>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 max-w-7xl mx-auto">
        {categories.map((category, index) => (
          <a
            key={category.name}
            href="#"
            className="group relative overflow-hidden aspect-[3/4] cursor-pointer"
            style={{ animationDelay: `${index * 0.15}s` }}
          >
            <Image
              src={category.image}
              alt={category.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-foreground/20 group-hover:bg-foreground/40 transition-all duration-500" />
            <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
              <p className="text-background/60 text-[10px] tracking-[0.3em] uppercase mb-1">
                {category.count}
              </p>
              <h3 className="font-serif text-xl lg:text-2xl text-background tracking-wide">
                {category.name}
              </h3>
              <div className="h-px w-0 bg-accent mt-3 group-hover:w-16 transition-all duration-500" />
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
