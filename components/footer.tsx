import Link from "next/link"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-navy font-bold text-lg">CS</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Capitol Spirits</h3>
                <p className="text-xs text-white/70">& Convenience</p>
              </div>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Your trusted neighborhood liquor store and convenience shop in the heart of Springfield, Illinois.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link href="/" className="text-white/80 hover:text-sky transition-colors text-sm">
                Home
              </Link>
              <Link href="/products" className="text-white/80 hover:text-sky transition-colors text-sm">
                Our Products
              </Link>
              <Link href="/about" className="text-white/80 hover:text-sky transition-colors text-sm">
                About Us
              </Link>
              <Link href="/location" className="text-white/80 hover:text-sky transition-colors text-sm">
                Store Location
              </Link>
              <Link href="/contact" className="text-white/80 hover:text-sky transition-colors text-sm">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Contact</h4>
            <div className="flex flex-col gap-3 text-sm">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-sky" />
                <span className="text-white/80">
                  1234 Main Street<br />
                  Springfield, IL 62701
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-sky" />
                <span className="text-white/80">(217) 555-0123</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-sky" />
                <span className="text-white/80">info@capitolspirits.com</span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold mb-4 text-lg">Store Hours</h4>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-sky" />
                <span className="text-white/80">Mon - Thu: 9AM - 10PM</span>
              </div>
              <div className="pl-6 text-white/80">Fri - Sat: 9AM - 11PM</div>
              <div className="pl-6 text-white/80">Sunday: 12PM - 8PM</div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} Capitol Spirits & Convenience. All rights reserved.</p>
          <p className="mt-1">Must be 21+ to purchase alcohol. Please drink responsibly.</p>
        </div>
      </div>
    </footer>
  )
}
