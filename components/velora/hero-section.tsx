"use client"

import Image from "next/image"

export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero-fashion.jpg"
        alt="Haute couture fashion runway"
        fill
        className="object-cover"
        priority
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-foreground/50" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
        <p className="text-background/70 text-xs tracking-[0.5em] uppercase mb-6 animate-fade-in-up">
          Spring / Summer 2026 Collection
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-background tracking-[0.08em] animate-fade-in-up-delay-1 text-balance">
          The Art of
          <br />
          <span className="italic">Elegance</span>
        </h1>
        <p className="text-background/60 text-sm md:text-base max-w-md mt-6 leading-relaxed tracking-wide animate-fade-in-up-delay-2">
          Discover curated collections from the world&apos;s most prestigious fashion houses
        </p>
        <a
          href="#new-arrivals"
          className="mt-10 px-10 py-3.5 border border-background/40 text-background text-xs tracking-[0.3em] uppercase hover:bg-background hover:text-foreground transition-all duration-500 animate-fade-in-up-delay-3"
        >
          Explore Collection
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-background/40 text-[10px] tracking-[0.3em] uppercase">
          Scroll
        </span>
        <div className="w-px h-10 bg-background/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-4 bg-background/60 animate-bounce" />
        </div>
      </div>
    </section>
  )
}
