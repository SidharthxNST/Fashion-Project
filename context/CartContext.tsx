"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { toast } from "sonner"

export type CartItem = {
    id: number
    name: string
    price: string // e.g., "$2,450"
    image: string
    designer: string
    size: string
    color: string
    quantity: number
}

type CartContextType = {
    items: CartItem[]
    addToCart: (item: Omit<CartItem, "quantity">) => void
    removeFromCart: (itemId: number, size: string, color: string) => void
    updateQuantity: (itemId: number, size: string, color: string, quantity: number) => void
    cartCount: number
    cartTotal: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([])

    // Load cart from local storage on mount
    useEffect(() => {
        const savedCart = localStorage.getItem("cart")
        if (savedCart) {
            try {
                setItems(JSON.parse(savedCart))
            } catch (e) {
                console.error("Failed to parse cart", e)
            }
        }
    }, [])

    // Save cart to local storage on change
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(items))
    }, [items])

    const addToCart = (newItem: Omit<CartItem, "quantity">) => {
        setItems((prevItems) => {
            const existingItemIndex = prevItems.findIndex(
                (item) =>
                    item.id === newItem.id &&
                    item.size === newItem.size &&
                    item.color === newItem.color
            )

            if (existingItemIndex > -1) {
                const newItems = [...prevItems]
                newItems[existingItemIndex].quantity += 1
                toast.success("Item quantity updated in bag")
                return newItems
            } else {
                toast.success("Added to bag")
                return [...prevItems, { ...newItem, quantity: 1 }]
            }
        })
    }

    const removeFromCart = (itemId: number, size: string, color: string) => {
        setItems((prevItems) =>
            prevItems.filter(
                (item) => !(item.id === itemId && item.size === size && item.color === color)
            )
        )
        toast.success("Item removed from bag")
    }

    const updateQuantity = (itemId: number, size: string, color: string, quantity: number) => {
        if (quantity < 1) return
        setItems((prevItems) =>
            prevItems.map((item) =>
                item.id === itemId && item.size === size && item.color === color
                    ? { ...item, quantity }
                    : item
            )
        )
    }

    const cartCount = items.reduce((total, item) => total + item.quantity, 0)

    // Calculate total price (parsing "$2,450" -> 2450)
    const cartTotal = items.reduce((total, item) => {
        const price = parseFloat(item.price.replace(/[^0-9.-]+/g, ""))
        return total + price * item.quantity
    }, 0)

    return (
        <CartContext.Provider
            value={{ items, addToCart, removeFromCart, updateQuantity, cartCount, cartTotal }}
        >
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext)
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider")
    }
    return context
}
