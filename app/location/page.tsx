import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Mail, Clock, Car, Navigation, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function LocationPage() {
  return (
    <div className="bg-background">
      {/* Page Header */}
      <section className="bg-navy py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Store Location
          </h1>
          <p className="text-white/80">
            Find us in the heart of Springfield, Illinois.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Map & Address */}
            <div>
              <Card className="overflow-hidden">
                <div className="aspect-video relative bg-muted">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d49165.42890999994!2d-89.69901455!3d39.781720449999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x887539c9aa77d4f1%3A0x98cc653e6a43ca32!2sSpringfield%2C%20IL!5e0!3m2!1sen!2sus!4v1709847600000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0, position: 'absolute', top: 0, left: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Store Location Map"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6 text-navy" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg mb-1">
                        Capitol Spirits & Convenience
                      </h3>
                      <p className="text-muted-foreground">
                        1234 Main Street<br />
                        Springfield, IL 62701
                      </p>
                      <a 
                        href="https://www.google.com/maps/dir/?api=1&destination=1234+Main+Street+Springfield+IL+62701"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 mt-3 text-navy hover:underline font-medium"
                      >
                        <Navigation className="h-4 w-4" />
                        Get Directions
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Store Photo */}
              <Card className="mt-6 overflow-hidden">
                <div className="relative h-64">
                  <Image
                    src="/store-front.jpg"
                    alt="Capitol Spirits & Convenience Storefront"
                    fill
                    className="object-cover"
                  />
                </div>
              </Card>
            </div>

            {/* Store Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  Visit Our Store
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Located in downtown Springfield, Capitol Spirits & Convenience 
                  is your one-stop shop for premium liquors, fine wines, craft beers, 
                  and everyday essentials. We have ample parking available and are 
                  easily accessible from I-55.
                </p>
              </div>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center shrink-0">
                      <Clock className="h-6 w-6 text-navy" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-3">Store Hours</h3>
                      <div className="space-y-2 text-muted-foreground">
                        <div className="flex justify-between">
                          <span>Monday - Thursday</span>
                          <span className="font-medium text-foreground">9:00 AM - 10:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Friday - Saturday</span>
                          <span className="font-medium text-foreground">9:00 AM - 11:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Sunday</span>
                          <span className="font-medium text-foreground">12:00 PM - 8:00 PM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center shrink-0">
                      <Phone className="h-6 w-6 text-navy" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                      <a href="tel:+12175550123" className="text-navy hover:underline">
                        (217) 555-0123
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center shrink-0">
                      <Mail className="h-6 w-6 text-navy" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Email</h3>
                      <a href="mailto:info@capitolspirits.com" className="text-navy hover:underline">
                        info@capitolspirits.com
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center shrink-0">
                      <Car className="h-6 w-6 text-navy" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground mb-1">Parking</h3>
                      <p className="text-muted-foreground">
                        Free parking available in our lot. Additional street parking available.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/products" className="flex-1">
                  <Button className="w-full bg-navy hover:bg-navy/90 text-white" size="lg">
                    Browse Products
                  </Button>
                </Link>
                <Link href="/contact" className="flex-1">
                  <Button variant="outline" className="w-full border-navy text-navy hover:bg-navy hover:text-white" size="lg">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-sky">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground text-center mb-8">
            What We Offer
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Premium Spirits",
                description: "Wide selection of whiskey, vodka, rum, tequila, and more from top brands."
              },
              {
                title: "Fine Wines",
                description: "Red, white, and sparkling wines from renowned vineyards around the world."
              },
              {
                title: "Craft Beers",
                description: "Local and imported craft beers, plus all your favorite domestic brands."
              },
              {
                title: "Mixers & Essentials",
                description: "Everything you need for the perfect cocktail, including ice and garnishes."
              },
              {
                title: "Snacks & Beverages",
                description: "Chips, nuts, soft drinks, and other convenience items for any occasion."
              },
              {
                title: "Tobacco Products",
                description: "Cigarettes, cigars, and tobacco accessories for adult customers."
              }
            ].map((item, index) => (
              <Card key={index} className="bg-card">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
