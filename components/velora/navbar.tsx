"use client"

import { useState, useEffect } from "react"
import { Search, Heart, User, ShoppingBag, Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCart } from "@/context/CartContext"

const navLinks = [
  { label: "New Arrivals", href: "#new-arrivals" },
  { label: "Designers", href: "#designers" },
  { label: "Women", href: "#women" },
  { label: "Men", href: "#men" },
  { label: "Accessories", href: "#accessories" },
  { label: "Editorial", href: "#editorial" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { cartCount } = useCart()
  const pathname = usePathname()
  const isHome = pathname === "/"
  const isScrolled = scrolled || !isHome

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
            ? "bg-background/90 backdrop-blur-md border-b border-border/50 py-3"
            : "bg-transparent py-5"
          }`}
      >
        {/* Top announcement bar */}
        <div
          className={`text-center text-xs tracking-[0.3em] uppercase transition-all duration-500 overflow-hidden ${isScrolled ? "h-0 opacity-0" : "h-6 opacity-100"
            }`}
        >
          <p className={`${isScrolled ? "text-foreground" : "text-background"}`}>
            Complimentary Shipping on Orders Over $500
          </p>
        </div>

        <nav className="flex items-center justify-between px-6 lg:px-12">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden transition-colors ${isScrolled ? "text-foreground" : "text-background"
              }`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          {/* Left nav links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.slice(0, 3).map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`gold-underline text-xs tracking-[0.2em] uppercase transition-colors ${isScrolled
                    ? "text-foreground hover:text-foreground/70"
                    : "text-background/90 hover:text-background"
                  }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Logo */}
          <a
            href="#"
            className={`font-serif text-2xl lg:text-3xl tracking-[0.15em] transition-colors ${isScrolled ? "text-foreground" : "text-background"
              }`}
          >
            {"V\u00C9LORA"}
          </a>

          {/* Right nav links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.slice(3).map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`gold-underline text-xs tracking-[0.2em] uppercase transition-colors ${isScrolled
                    ? "text-foreground hover:text-foreground/70"
                    : "text-background/90 hover:text-background"
                  }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center gap-5">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className={`transition-colors ${isScrolled ? "text-foreground" : "text-background"
                }`}
              aria-label="Search"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>
            <button
              className={`hidden sm:block transition-colors ${isScrolled ? "text-foreground" : "text-background"
                }`}
              aria-label="Wishlist"
            >
              <Heart size={18} strokeWidth={1.5} />
            </button>
            <button
              className={`hidden sm:block transition-colors ${isScrolled ? "text-foreground" : "text-background"
                }`}
              aria-label="Account"
            >
              <User size={18} strokeWidth={1.5} />
            </button>
            <Link
              href="/cart"
              className={`relative transition-colors ${isScrolled ? "text-foreground" : "text-background"
                }`}
              aria-label="Shopping bag"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-accent text-background text-[9px] flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </nav>

        {/* Search overlay - glassmorphism */}
        <div
          className={`absolute top-full left-0 right-0 transition-all duration-500 overflow-hidden ${searchOpen ? "max-h-24 opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <div className="bg-background/70 backdrop-blur-xl border-b border-border/30 px-6 lg:px-12 py-4">
            <div className="max-w-2xl mx-auto relative">
              <input
                type="text"
                placeholder="Search designers, collections, styles..."
                className="w-full bg-foreground/5 backdrop-blur-sm border border-border/50 px-5 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent/50 transition-colors tracking-wide"
              />
              <Search
                size={16}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-background transition-all duration-500 lg:hidden ${mobileMenuOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
          }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl tracking-[0.15em] text-foreground hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="flex items-center gap-6 mt-8 text-foreground">
            <Heart size={20} strokeWidth={1.5} />
            <User size={20} strokeWidth={1.5} />
            <ShoppingBag size={20} strokeWidth={1.5} />
          </div>
        </div>
      </div>
    </>
  )
}
