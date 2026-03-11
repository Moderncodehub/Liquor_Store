import Image from "next/image"
import Link from "next/link"
import { CheckCircle, Users, Award, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  return (
    <div className="bg-background">
      {/* Page Header */}
      <section className="bg-navy py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            About Us
          </h1>
          <p className="text-white/80">
            Your trusted neighborhood store since 2010.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Capitol Spirits & Convenience has been a cornerstone of the Springfield, 
                  Illinois community since 2010. What started as a small family-owned liquor 
                  store has grown into the trusted one-stop shop for spirits, wines, beers, 
                  and everyday essentials.
                </p>
                <p>
                  Our founders, the Johnson family, believed in providing quality products 
                  with exceptional customer service. That philosophy continues to guide 
                  everything we do today. Whether you are looking for a rare bourbon, 
                  the perfect wine for dinner, or just need to grab some snacks, we are here 
                  to help.
                </p>
                <p>
                  We take pride in knowing our customers by name and remembering their 
                  preferences. That personal touch, combined with our carefully curated 
                  selection, keeps our neighbors coming back year after year.
                </p>
              </div>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/store-front.jpg"
                alt="Capitol Spirits & Convenience Store"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-sky">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-foreground text-center mb-12">
            What We Stand For
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                title: "Community First",
                description: "We are proud to support local events, charities, and organizations throughout Springfield."
              },
              {
                icon: Award,
                title: "Quality Selection",
                description: "Every product on our shelves is carefully chosen to meet our high standards."
              },
              {
                icon: Heart,
                title: "Customer Care",
                description: "Your satisfaction is our priority. We go above and beyond for every customer."
              },
              {
                icon: CheckCircle,
                title: "Fair Pricing",
                description: "Competitive prices on premium products. No surprises at checkout."
              }
            ].map((value, index) => (
              <Card key={index} className="bg-card">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-6 w-6 text-navy" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: "14+", label: "Years in Business" },
              { number: "500+", label: "Products Available" },
              { number: "10K+", label: "Happy Customers" },
              { number: "24", label: "Local Staff Members" }
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-4xl md:text-5xl font-bold text-navy mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-navy">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Come Visit Us
          </h2>
          <p className="text-white/80 max-w-xl mx-auto mb-8">
            We would love to meet you and help you find exactly what you are looking for. 
            Stop by our store or get in touch with us today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/location">
              <Button size="lg" className="bg-sky text-navy hover:bg-sky/90">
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
