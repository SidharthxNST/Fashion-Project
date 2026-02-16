"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart } from "lucide-react"
import { useState } from "react"
import { products } from "@/lib/data"


export default function ProductGrid() {
  return (
    <section id="new-arrivals" className="px-6 lg:px-12 py-20 lg:py-32">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 max-w-7xl mx-auto">
        <div>
          <p className="text-accent text-xs tracking-[0.4em] uppercase mb-3">
            Carefully Selected
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl tracking-[0.05em] text-foreground">
            New Arrivals
          </h2>
        </div>
        <a
          href="#"
          className="gold-underline text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors mt-4 md:mt-0"
        >
          View All
        </a>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-7xl mx-auto">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

function ProductCard({
  product,
}: {
  product: (typeof products)[0]
}) {
  const [isWishlisted, setIsWishlisted] = useState(false)

  return (
    <div className="group cursor-pointer">
      <Link href={`/product/${product.id}`}>
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-secondary mb-4">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Tag */}
          {product.tag && (
            <span className="absolute top-3 left-3 bg-foreground text-background text-[9px] tracking-[0.2em] uppercase px-3 py-1.5">
              {product.tag}
            </span>
          )}

          {/* Wishlist button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              setIsWishlisted(!isWishlisted)
            }}
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-background/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300 z-10"
            aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart
              size={14}
              strokeWidth={1.5}
              className={isWishlisted ? "fill-accent text-accent" : "text-foreground"}
            />
          </button>

          {/* Quick add */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
            <button className="w-full bg-foreground/90 backdrop-blur-sm text-background text-[10px] tracking-[0.2em] uppercase py-3 hover:bg-foreground transition-colors">
              Quick Add
            </button>
          </div>
        </div>

        {/* Details */}
        <div className="px-1">
          <p className="text-muted-foreground text-[10px] tracking-[0.2em] uppercase mb-1">
            {product.designer}
          </p>
          <h3 className="text-foreground text-sm tracking-wide mb-1.5 group-hover:text-accent transition-colors">
            {product.name}
          </h3>
          <p className="text-foreground text-sm tracking-wide">{product.price}</p>
        </div>
      </Link>
    </div>
  )
}
