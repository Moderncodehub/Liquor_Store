"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, ShoppingCart, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { items } = useCart()
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <header className="bg-navy text-navy-foreground sticky top-0 z-50">
      {/* Top bar */}
      <div className="border-b border-white/10">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>Springfield, IL</span>
              </div>
              <div className="hidden sm:flex items-center gap-1">
                <Phone className="h-4 w-4" />
                <span>(217) 555-0123</span>
              </div>
            </div>
            <div className="text-white/80">
              Open Daily: 9AM - 10PM
            </div>
          </div>
        </div>
      </div>
      
      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <span className="text-navy font-bold text-lg">CS</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="font-bold text-xl leading-tight">Capitol Spirits</h1>
              <p className="text-xs text-white/70">& Convenience</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="hover:text-sky transition-colors font-medium">
              Home
            </Link>
            <Link href="/products" className="hover:text-sky transition-colors font-medium">
              Products
            </Link>
            <Link href="/about" className="hover:text-sky transition-colors font-medium">
              About
            </Link>
            <Link href="/location" className="hover:text-sky transition-colors font-medium">
              Location
            </Link>
            <Link href="/contact" className="hover:text-sky transition-colors font-medium">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-sky text-navy text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Button>
            </Link>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-white hover:bg-white/10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-white/10 pt-4">
            <div className="flex flex-col gap-4">
              <Link href="/" className="hover:text-sky transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link href="/products" className="hover:text-sky transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                Products
              </Link>
              <Link href="/about" className="hover:text-sky transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                About
              </Link>
              <Link href="/location" className="hover:text-sky transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                Location
              </Link>
              <Link href="/contact" className="hover:text-sky transition-colors font-medium" onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
