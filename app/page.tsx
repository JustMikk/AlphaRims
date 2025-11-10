import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Wrench, Cog, Target, Droplet, Hammer, ShoppingCart, CheckCircle, Clock, Award } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Home() {
  const services = [
    {
      icon: Droplet,
      title: "Powder Coating",
      description: "High-quality powder coating in any desired color",
    },
    {
      icon: Cog,
      title: "CNC Machining",
      description: "Precision CNC operations for perfect wheels",
    },
    {
      icon: Target,
      title: "Wheel Straightening",
      description: "Professional straightening of damaged wheels",
    },
    {
      icon: Wrench,
      title: "Stripping & Blasting",
      description: "Thorough stripping and blasting for a perfect base",
    },
    {
      icon: Hammer,
      title: "Wheel Repair",
      description: "Expert repair of all types of wheel damage",
    },
    {
      icon: ShoppingCart,
      title: "Wheel Sales & Purchase",
      description: "Wide selection of wheels in various sizes and styles",
      hasButton: true,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <Image
            src="/high-end-luxury-car-wheel-close-up-dark-automotive.jpg"
            alt="Premium wheel"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background/80 to-background" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-5xl">
          <div className="inline-flex items-center gap-2 bg-primary/20 border border-primary/50 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-6 animate-fade-in-up">
            <Award className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
            <span className="text-primary text-xs sm:text-sm font-semibold">Specialist since 2010</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 sm:mb-6 text-balance animate-fade-in-up [animation-delay:100ms] px-2 leading-tight">
            Your <span className="text-primary">Wheel</span> Specialist.
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground mb-6 sm:mb-8 max-w-3xl mx-auto text-balance animate-fade-in-up [animation-delay:200ms] px-4 leading-relaxed">
            From repair and powder coating to CNC machining. We make your wheels look like new again.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-in-up [animation-delay:300ms] px-4">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-base sm:text-lg px-6 sm:px-8 shadow-lg shadow-primary/30 hover:shadow-primary/50 transition-all hover:scale-105 hover:-translate-y-1 w-full sm:w-auto"
            >
              <Link href="/offerte">Request a Quote</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-border text-foreground hover:bg-card text-base sm:text-lg px-6 sm:px-8 bg-transparent hover:border-primary transition-all w-full sm:w-auto hover:scale-105"
            >
              <Link href="/services">View Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-secondary border-y border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
            {[
              { icon: CheckCircle, value: "5000+", label: "Wheels Serviced" },
              { icon: Clock, value: "15+", label: "Years Experience" },
              { icon: Award, value: "100%", label: "Customer Satisfaction" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center group cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-center gap-2 mb-2 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                  <div className="text-3xl sm:text-4xl font-bold text-foreground font-heading">{stat.value}</div>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-primary font-semibold text-xs sm:text-sm uppercase tracking-wider animate-fade-in-up">
              What We Do
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-2 mb-3 sm:mb-4 px-4 animate-fade-in-up [animation-delay:100ms] font-heading">
              Our Expertise
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg px-4 animate-fade-in-up [animation-delay:200ms]">
              Professional wheel service with years of experience
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-card/50 backdrop-blur border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2 group animate-fade-in-up"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <CardContent className="p-5 sm:p-6">
                  <div className="bg-primary/10 w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary group-hover:scale-125 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2 font-heading">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  {service.hasButton && (
                    <Button
                      asChild
                      variant="outline"
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent transition-all w-full sm:w-auto hover:scale-105"
                    >
                      <a
                        href="https://www.marktplaats.nl/u/beautifulrims/47376108/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Inventory
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <span className="text-primary font-semibold text-xs sm:text-sm uppercase tracking-wider animate-fade-in-up">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-2 mb-3 sm:mb-4 px-4 animate-fade-in-up [animation-delay:100ms] font-heading">
              Recent Work
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg px-4 animate-fade-in-up [animation-delay:200ms]">
              View our transformations
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto mb-6 sm:mb-8">
            <div className="relative aspect-square sm:col-span-2 sm:row-span-2 rounded-xl overflow-hidden group cursor-pointer animate-fade-in-up">
              <Image
                src="/before-and-after-car-wheel-restoration-damaged-whe.jpg"
                alt="Project 1"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-6 group-hover:translate-y-0 translate-y-2 transition-transform duration-300">
                <span className="text-primary font-semibold text-xs sm:text-sm mb-1 sm:mb-2">FEATURED PROJECT</span>
                <p className="text-foreground font-bold text-xl sm:text-2xl mb-1 sm:mb-2 font-heading">
                  Before & After: Wheel Repair
                </p>
                <p className="text-muted-foreground text-xs sm:text-sm">Complete restoration with powder coating</p>
              </div>
            </div>

            {[
              {
                src: "/powder-coated-car-wheels-glossy-black-finish-premi.jpg",
                alt: "Project 2",
                tag: "POWDER COATING",
                title: "Glossy Black",
              },
              {
                src: "/cnc-machined-car-wheel-precision-finish-automotive.jpg",
                alt: "Project 3",
                tag: "CNC MACHINING",
                title: "Precision Work",
              },
            ].map((project, index) => (
              <div
                key={index}
                className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${100 + index * 80}ms` }}
              >
                <Image
                  src={project.src || "/placeholder.svg"}
                  alt={project.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent flex items-end group-hover:from-secondary/90 transition-all duration-300">
                  <div className="p-3 sm:p-4 group-hover:translate-y-0 translate-y-1 transition-transform duration-300">
                    <span className="text-primary text-xs font-semibold">{project.tag}</span>
                    <p className="text-foreground font-semibold text-sm sm:text-base font-heading">{project.title}</p>
                  </div>
                </div>
              </div>
            ))}

            <div className="relative aspect-square sm:col-span-2 rounded-xl overflow-hidden group cursor-pointer animate-fade-in-up [animation-delay:260ms]">
              <Image
                src="/restored-alloy-wheels-custom-color-powder-coating.jpg"
                alt="Project 4"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent flex items-end group-hover:from-secondary/90 transition-all duration-300">
                <div className="p-4 sm:p-6 group-hover:translate-y-0 translate-y-2 transition-transform duration-300">
                  <span className="text-primary text-xs font-semibold">CUSTOM COLOR</span>
                  <p className="text-foreground font-bold text-lg sm:text-xl font-heading">Metallic Blue Finish</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center px-4 animate-fade-in-up [animation-delay:300ms]">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-border text-foreground hover:bg-card bg-transparent hover:border-primary transition-all w-full sm:w-auto hover:scale-105"
            >
              <Link href="/projecten">View all projects</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/luxury-sports-car-wheels-close-up-dramatic-lightin.jpg"
            alt="CTA Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-primary/40" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 text-balance animate-fade-in-up font-heading">
            Ready to <span className="text-primary">transform</span> your wheels?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto px-4 animate-fade-in-up [animation-delay:100ms] leading-relaxed">
            Contact us today for a free quote
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground text-base sm:text-lg px-8 sm:px-12 py-5 sm:py-6 shadow-2xl shadow-primary/40 hover:shadow-primary/60 transition-all hover:scale-105 hover:-translate-y-2 animate-fade-in-up [animation-delay:200ms]"
          >
            <Link href="/offerte">Start Your Quote Today</Link>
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
                  { href: "/services", label: "Services" },
                  { href: "/projects", label: "Projects" },
                  { href: "/about-us", label: "About Us" },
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
