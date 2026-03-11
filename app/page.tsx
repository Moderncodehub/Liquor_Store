import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Truck, Clock, Shield, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ProductCard } from "@/components/product-card"
import { getFeaturedProducts, categories } from "@/lib/products"

export default function HomePage() {
  const featuredProducts = getFeaturedProducts()

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] overflow-hidden">
        <Image
          src="/hero-liquor.jpg"
          alt="Capitol Spirits & Convenience Store Interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 text-balance">
                Your Neighborhood Spirits & Convenience
              </h1>
              <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                Premium liquors, fine wines, craft beers, and everyday essentials. 
                Proudly serving Springfield, Illinois since 2010.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/products">
                  <Button size="lg" className="bg-sky text-navy hover:bg-sky/90 font-semibold">
                    Shop Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/location">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                    Visit Our Store
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-sky">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4 bg-card p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center">
                <Clock className="h-6 w-6 text-navy" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Open Late</h3>
                <p className="text-sm text-muted-foreground">7 days a week for your convenience</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-card p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center">
                <Shield className="h-6 w-6 text-navy" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Quality Guaranteed</h3>
                <p className="text-sm text-muted-foreground">Premium products at fair prices</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-card p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center">
                <Truck className="h-6 w-6 text-navy" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Curbside Pickup</h3>
                <p className="text-sm text-muted-foreground">Order ahead, we bring it out</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Shop by Category
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From premium spirits to everyday essentials, we have everything you need.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.slice(0, 6).map((category) => (
              <Link 
                key={category.name} 
                href={`/products?category=${encodeURIComponent(category.name)}`}
              >
                <Card className="hover:border-navy/30 hover:shadow-md transition-all cursor-pointer group">
                  <CardContent className="p-6 text-center">
                    <span className="text-3xl mb-2 block">{category.icon}</span>
                    <h3 className="font-medium text-foreground group-hover:text-navy transition-colors">
                      {category.name}
                    </h3>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/products">
              <Button variant="outline" className="border-navy text-navy hover:bg-navy hover:text-white">
                View All Categories
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Products
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Hand-picked favorites and best sellers from our shelves.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/products">
              <Button size="lg" className="bg-navy hover:bg-navy/90 text-white">
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-sky">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
            What Our Customers Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Michael R.",
                text: "Best selection of bourbon in Springfield! The staff really knows their spirits.",
                rating: 5
              },
              {
                name: "Sarah L.",
                text: "Love the convenience section. Great for quick stops and they always have what I need.",
                rating: 5
              },
              {
                name: "David M.",
                text: "Been coming here for years. Fair prices and friendly service every time.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <Card key={index} className="bg-card">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-foreground mb-4 italic">{`"${testimonial.text}"`}</p>
                  <p className="font-semibold text-navy">- {testimonial.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navy">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Visit Us Today
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Located in the heart of Springfield, Illinois. Stop by for premium spirits, 
            craft beers, fine wines, and all your convenience needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/location">
              <Button size="lg" className="bg-sky text-navy hover:bg-sky/90 font-semibold">
                Get Directions
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
