"use client"

import { products } from "@/lib/data"
import Image from "next/image"
import { notFound, useParams } from "next/navigation"
import { useState } from "react"
import { Heart, ShoppingBag } from "lucide-react"
import { useCart } from "@/context/CartContext"
import { toast } from "sonner"

export default function ProductPage() {
    const params = useParams()
    const id = Number(params.id)
    const product = products.find((p) => p.id === id)

    const [selectedSize, setSelectedSize] = useState<string | null>(null)
    const [selectedColor, setSelectedColor] = useState<string | null>(null)
    const [isWishlisted, setIsWishlisted] = useState(false)
    const { addToCart } = useCart()

    if (!product) {
        return <div className="min-h-screen flex items-center justify-center">Product not found</div>
    }

    return (
        <div className="min-h-screen bg-background pt-24 pb-12 px-6 lg:px-12">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                {/* Left: Image Gallery */}
                <div className="relative aspect-[3/4] bg-secondary overflow-hidden">
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        priority
                    />
                    {product.tag && (
                        <span className="absolute top-6 left-6 bg-foreground text-background text-xs tracking-[0.2em] uppercase px-4 py-2">
                            {product.tag}
                        </span>
                    )}
                </div>

                {/* Right: Product Details */}
                <div className="flex flex-col justify-center">
                    <div className="mb-8">
                        <p className="text-accent text-sm tracking-[0.3em] uppercase mb-2">
                            {product.designer}
                        </p>
                        <h1 className="font-serif text-4xl lg:text-5xl text-foreground mb-4">
                            {product.name}
                        </h1>
                        <p className="text-xl tracking-wide text-foreground">{product.price}</p>
                    </div>

                    <div className="prose prose-sm text-muted-foreground mb-10 max-w-none">
                        <p>{product.description}</p>
                    </div>

                    {/* Selectors */}
                    <div className="space-y-8 mb-10">
                        {/* Colors */}
                        {product.colors && product.colors.length > 0 && (
                            <div>
                                <p className="text-xs tracking-[0.2em] uppercase mb-4 text-foreground">
                                    Color: <span className="text-muted-foreground">{selectedColor || "Select Color"}</span>
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    {product.colors.map((color) => (
                                        <button
                                            key={color}
                                            onClick={() => setSelectedColor(color)}
                                            className={`h-10 px-6 border text-xs uppercase tracking-wider transition-all duration-300 ${selectedColor === color
                                                ? "border-foreground bg-foreground text-background"
                                                : "border-muted-foreground/30 text-foreground hover:border-foreground"
                                                }`}
                                        >
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Sizes */}
                        {product.sizes && product.sizes.length > 0 && (
                            <div>
                                <div className="flex justify-between items-center mb-4">
                                    <p className="text-xs tracking-[0.2em] uppercase text-foreground">
                                        Size: <span className="text-muted-foreground">{selectedSize || "Select Size"}</span>
                                    </p>
                                    <button className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground underline decoration-1 underline-offset-4 hover:text-foreground transition-colors">
                                        Size Guide
                                    </button>
                                </div>
                                <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`h-10 border text-xs uppercase tracking-wider transition-all duration-300 ${selectedSize === size
                                                ? "border-foreground bg-foreground text-background"
                                                : "border-muted-foreground/30 text-foreground hover:border-foreground"
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4 mb-12">
                        <button
                            onClick={() => {
                                if (!product.sizes || (product.sizes.length > 0 && !selectedSize)) {
                                    toast.error("Please select a size")
                                    return
                                }
                                if (!product.colors || (product.colors.length > 0 && !selectedColor)) {
                                    toast.error("Please select a color")
                                    return
                                }

                                addToCart({
                                    id: product.id,
                                    name: product.name,
                                    price: product.price,
                                    image: product.image,
                                    designer: product.designer,
                                    size: selectedSize || "One Size",
                                    color: selectedColor || "Standard",
                                })
                            }}
                            className="flex-1 bg-foreground text-background h-14 text-xs tracking-[0.2em] uppercase transition-transform active:scale-[0.99] hover:bg-foreground/90 flex items-center justify-center gap-2"
                        >
                            <ShoppingBag size={16} />
                            Add to Bag
                        </button>
                        <button
                            onClick={() => setIsWishlisted(!isWishlisted)}
                            className={`w-14 h-14 border flex items-center justify-center transition-colors duration-300 ${isWishlisted
                                ? "border-accent bg-accent/10"
                                : "border-muted-foreground/30 hover:border-foreground"
                                }`}
                            aria-label="Add to wishlist"
                        >
                            <Heart
                                size={20}
                                className={`transition-colors duration-300 ${isWishlisted ? "fill-accent text-accent" : "text-foreground"
                                    }`}
                            />
                        </button>
                    </div>

                    {/* Details List */}
                    {product.details && (
                        <div className="border-t border-border pt-8">
                            <h3 className="text-xs tracking-[0.2em] uppercase mb-6 text-foreground">
                                Product Details
                            </h3>
                            <ul className="space-y-3">
                                {product.details.map((detail, index) => (
                                    <li key={index} className="text-sm text-muted-foreground flex items-start gap-3">
                                        <span className="block w-1 h-1 bg-accent rounded-full mt-2" />
                                        {detail}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
