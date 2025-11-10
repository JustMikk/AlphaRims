import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import Image from "next/image"
import Link from "next/link"

export default function ProjectenPage() {
  const projects = [
    {
      title: "Before & After: Complete Wheel Repair",
      description:
        "These wheels came in with severe rim damage and corrosion. After straightening, repair and powder coating in glossy black, they look like new again.",
      image: "/before-and-after-car-wheel-restoration-damaged-whe.jpg",
      services: ["Straightening", "Repair", "Powder Coating"],
    },
    {
      title: "Powder Coating: Glossy Black",
      description:
        "A set of premium wheels finished with high-quality glossy black powder coating. The result is a deep, durable shine that lasts for years.",
      image: "/powder-coated-car-wheels-glossy-black-finish-premi.jpg",
      services: ["Stripping", "Powder Coating"],
    },
    {
      title: "CNC Machining: Precision Work",
      description:
        "These wheels have been completely restored and finished with a beautiful CNC finish. The diamond-cut finish gives a luxurious appearance.",
      image: "/cnc-machined-car-wheel-precision-finish-automotive.jpg",
      services: ["CNC Machining", "Powder Coating"],
    },
    {
      title: "Custom Color: Metallic Blue",
      description:
        "A unique custom color for these wheels. The metallic blue powder coating gives the car a striking and personal appearance.",
      image: "/restored-alloy-wheels-custom-color-powder-coating.jpg",
      services: ["Stripping", "Powder Coating"],
    },
    {
      title: "Premium Restoration",
      description:
        "Complete restoration of these high-end wheels. From stripping to powder coating and CNC machining, everything was carried out with the greatest care.",
      image: "/luxury-sports-car-wheels-close-up-dramatic-lightin.jpg",
      services: ["Stripping", "Repair", "CNC Machining", "Powder Coating"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-12 sm:pb-16 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/before-and-after-car-wheel-restoration-damaged-whe.jpg"
            alt="Projects"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 sm:mb-6 text-balance animate-fade-in-up font-heading">
            Our Projects
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed animate-fade-in-up [animation-delay:100ms] px-4">
            View a selection of our recently completed projects. From complete restorations to custom powder coatings,
            each project is carried out with the same dedication and craftsmanship.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="bg-card border-border overflow-hidden hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2 group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-2 gap-0">
                    <div className="relative aspect-square md:aspect-auto overflow-hidden">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="p-6 sm:p-8 flex flex-col justify-center group-hover:translate-x-1 transition-transform duration-300">
                      <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 font-heading group-hover:text-primary transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">
                        {project.description}
                      </p>
                      <div>
                        <h4 className="text-xs sm:text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                          Services performed:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.services.map((service, idx) => (
                            <span
                              key={idx}
                              className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs sm:text-sm border border-primary/30 hover:bg-primary/20 hover:border-primary/50 transition-all duration-300"
                            >
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto text-center">
            {[
              { value: "500+", label: "Wheels restored" },
              { value: "10+", label: "Years experience" },
              { value: "100%", label: "Customer satisfaction" },
            ].map((stat, index) => (
              <div
                key={index}
                className="group cursor-pointer animate-fade-in-up hover:scale-110 transition-transform duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary mb-2 font-heading group-hover:scale-125 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-sm sm:text-base text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 text-balance animate-fade-in-up font-heading">
            Want such a result too?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto animate-fade-in-up [animation-delay:100ms] leading-relaxed px-4">
            Let us transform your wheels. Request a free quote today.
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
