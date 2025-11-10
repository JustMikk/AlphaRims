import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Wrench, Cog, Target, Droplet, Hammer, ShoppingCart, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ServicesPage() {
  const services = [
    {
      icon: Droplet,
      title: "Powder Coating",
      description: "High-quality powder coating in any desired color for a durable and stylish finish on your wheels.",
      features: [
        "Choice of hundreds of RAL colors",
        "Matte, glossy or metallic finish",
        "Durable protection against corrosion",
        "Environmentally friendly process",
        "Fast delivery time",
      ],
    },
    {
      icon: Cog,
      title: "CNC Machining",
      description:
        "Precision CNC operations for perfect wheels. We machine your wheels with the latest CNC technology for a factory-like finish.",
      features: [
        "High-quality CNC machines",
        "Precision to the micron",
        "Diamond finish possible",
        "Suitable for all wheel types",
        "Professional post-treatment",
      ],
    },
    {
      icon: Target,
      title: "Wheel Straightening",
      description:
        "Professional straightening of damaged wheels. We have modern straightening equipment to make your wheels perfectly round again.",
      features: [
        "Radial and axial straightening",
        "Suitable for steel and alloy wheels",
        "Check on balancing machine",
        "No warranty loss",
        "Also for heavily damaged wheels",
      ],
    },
    {
      icon: Wrench,
      title: "Stripping & Blasting",
      description:
        "Thorough stripping and blasting for a perfect base. We completely remove old paint and corrosion for optimal results.",
      features: [
        "Chemical stripping",
        "Sandblasting or glass bead blasting",
        "Removal of all old coating",
        "Perfect adhesion for new coating",
        "Environmentally friendly process",
      ],
    },
    {
      icon: Hammer,
      title: "Wheel Repair",
      description:
        "Expert repair of all types of wheel damage. From small scratches to heavy damage, we make your wheels look like new again.",
      features: [
        "Repair of scratches and dents",
        "Welding of cracks",
        "Repair of rim damage",
        "Removal of corrosion",
        "Complete restoration possible",
      ],
    },
    {
      icon: ShoppingCart,
      title: "Wheel Sales & Purchase",
      description:
        "Wide selection of wheels in various sizes and styles. We also buy your used wheels for a fair price.",
      features: [
        "Large stock of used wheels",
        "Various brands and sizes",
        "Purchase of used wheels",
        "Fair prices",
        "View our inventory on Marketplace",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-12 sm:pb-16 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/high-end-luxury-car-wheel-close-up-dark-automotive.jpg"
            alt="Services"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 sm:mb-6 text-balance animate-fade-in-up font-heading">
            Our Services
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed animate-fade-in-up [animation-delay:100ms] px-4">
            At BeautifulRims we offer a complete package of wheel services. From repair and powder coating to CNC
            machining and sales and purchase. Everything under one roof with years of experience and craftsmanship.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-card border-border overflow-hidden hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 animate-fade-in-up group"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-3 gap-6 p-6 sm:p-8">
                    <div className="md:col-span-1">
                      <div className="bg-primary/10 w-16 h-16 sm:w-20 sm:h-20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                        <service.icon className="w-8 h-8 sm:w-10 sm:h-10 text-primary group-hover:scale-125 transition-transform duration-300" />
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 font-heading">
                        {service.title}
                      </h3>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                    <div className="md:col-span-2">
                      <h4 className="text-base sm:text-lg font-semibold text-foreground mb-4 font-heading">
                        What we offer:
                      </h4>
                      <ul className="space-y-2 sm:space-y-3">
                        {service.features.map((feature, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-3 group/item animate-fade-in-left"
                            style={{ animationDelay: `${index * 80 + idx * 40}ms` }}
                          >
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5 group-hover/item:scale-125 transition-transform duration-300" />
                            <span className="text-sm sm:text-base text-muted-foreground group-hover/item:text-foreground transition-colors duration-300">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                      {service.title === "Wheel Sales & Purchase" && (
                        <Button
                          asChild
                          className="mt-6 bg-primary hover:bg-primary/90 text-primary-foreground transition-all hover:scale-105 hover:-translate-y-1 duration-300"
                        >
                          <a
                            href="https://www.marktplaats.nl/u/beautifulrims/47376108/"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View Inventory on Marketplace
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 text-balance animate-fade-in-up font-heading">
            Interested in one of our services?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto animate-fade-in-up [animation-delay:100ms] leading-relaxed px-4">
            Request a free quote today and discover what we can do for you.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-base sm:text-lg px-6 sm:px-8 transition-all hover:scale-105 hover:-translate-y-2 animate-fade-in-up [animation-delay:200ms]"
          >
            <Link href="/offerte">Request Quote</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary border-t border-border py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto mb-6 sm:mb-8">
            <div className="sm:col-span-2 lg:col-span-1 animate-fade-in-left">
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3 sm:mb-4 font-heading">BeautifulRims</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Your reliable partner for all wheel services. With years of experience and craftsmanship, we ensure your
                wheels look like new again.
              </p>
            </div>

            <div className="animate-fade-in-up">
              <h4 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4 font-heading">Sitemap</h4>
              <ul className="space-y-2">
                {[
                  { href: "/diensten", label: "Services" },
                  { href: "/projecten", label: "Projects" },
                  { href: "/over-ons", label: "About Us" },
                  { href: "/contact", label: "Contact" },
                ].map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors duration-300"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href="https://www.marktplaats.nl/u/beautifulrims/47376108/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    Marketplace
                  </a>
                </li>
              </ul>
            </div>

            <div className="animate-fade-in-right">
              <h4 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4 font-heading">
                Contact Information
              </h4>
              <div className="space-y-2 text-sm sm:text-base text-muted-foreground">
                <p>
                  <span className="font-semibold text-foreground">Address:</span>
                  <br />
                  Mockstreet 10
                  <br />
                  1010MM Mocktown
                </p>
                <p>
                  <span className="font-semibold text-foreground">Email:</span>
                  <br />
                  <a
                    href="mailto:beautifulrims@outlook.com"
                    className="hover:text-primary transition-colors break-all duration-300"
                  >
                    beautifulrims@outlook.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6 sm:pt-8 text-center text-xs sm:text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} BeautifulRims. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
