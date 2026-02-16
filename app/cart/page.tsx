"use client"

import { useCart } from "@/context/CartContext"
import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react"

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, cartTotal } = useCart()

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-background pt-32 px-6 flex flex-col items-center justify-center text-center">
                <h1 className="font-serif text-3xl mb-4 text-foreground">Your Shopping Bag is Empty</h1>
                <p className="text-muted-foreground mb-8">
                    Looks like you haven't added any pieces to your collection yet.
                </p>
                <Link
                    href="/"
                    className="bg-foreground text-background px-8 py-3 text-xs tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors"
                >
                    Continue Shopping
                </Link>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background pt-32 pb-20 px-6 lg:px-12">
            <div className="max-w-7xl mx-auto">
                <h1 className="font-serif text-3xl lg:text-4xl mb-12 text-foreground">Shopping Bag</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-8">
                        {items.map((item) => (
                            <div
                                key={`${item.id}-${item.size}-${item.color}`}
                                className="flex gap-6 border-b border-border pb-8"
                            >
                                <div className="relative w-24 h-32 bg-secondary shrink-0">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="text-sm font-medium text-foreground tracking-wide">
                                                {item.name}
                                            </h3>
                                            <p className="text-sm text-foreground">{item.price}</p>
                                        </div>
                                        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                                            {item.designer}
                                        </p>
                                        <div className="text-xs text-muted-foreground mt-2 space-y-1">
                                            <p>Size: {item.size}</p>
                                            <p>Color: {item.color}</p>
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-end mt-4">
                                        <div className="flex items-center border border-border">
                                            <button
                                                onClick={() =>
                                                    updateQuantity(item.id, item.size, item.color, item.quantity - 1)
                                                }
                                                className="p-2 hover:bg-secondary transition-colors"
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="w-8 text-center text-xs">{item.quantity}</span>
                                            <button
                                                onClick={() =>
                                                    updateQuantity(item.id, item.size, item.color, item.quantity + 1)
                                                }
                                                className="p-2 hover:bg-secondary transition-colors"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => removeFromCart(item.id, item.size, item.color)}
                                            className="text-xs text-muted-foreground hover:text-red-500 transition-colors flex items-center gap-1"
                                        >
                                            <Trash2 size={14} />
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-secondary/30 p-8 sticky top-32">
                            <h2 className="font-serif text-xl mb-6 text-foreground">Order Summary</h2>

                            <div className="space-y-4 text-sm mb-8">
                                <div className="flex justify-between text-muted-foreground">
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-muted-foreground">
                                    <span>Shipping</span>
                                    <span>Free</span>
                                </div>
                                <div className="flex justify-between text-foreground font-medium pt-4 border-t border-border">
                                    <span>Total</span>
                                    <span>${cartTotal.toLocaleString()}</span>
                                </div>
                            </div>

                            <button className="w-full bg-foreground text-background py-4 text-xs tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors flex items-center justify-center gap-2 group">
                                Proceed to Checkout
                                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                            </button>

                            <div className="mt-6 text-[10px] text-muted-foreground text-center">
                                <p>Secure Checkout - SSL Encrypted</p>
                                <p className="mt-2">Free shipping on all orders over $500</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
