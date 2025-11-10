import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Award, Users, Wrench, Heart } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function OverOnsPage() {
  const values = [
    {
      icon: Award,
      title: "Craftsmanship",
      description: "Years of experience and continuous development ensure the highest quality level.",
    },
    {
      icon: Users,
      title: "Personal Service",
      description: "Every project gets our full attention. Your satisfaction is our priority.",
    },
    {
      icon: Wrench,
      title: "Modern Equipment",
      description: "We continuously invest in the latest technology for the best results.",
    },
    {
      icon: Heart,
      title: "Passion for Wheels",
      description: "Our love for cars and wheels is visible in every project we undertake.",
    },
  ]

  const whyUs = [
    {
      title: "Everything under one roof",
      description:
        "From repair to powder coating and CNC machining. You don't need to go to multiple companies, we arrange everything for you.",
    },
    {
      title: "Fair prices",
      description: "Transparent prices without hidden costs. You know exactly what to expect in advance.",
    },
    {
      title: "Fast delivery time",
      description:
        "We understand that you want to get back on the road quickly. That's why we work efficiently without compromising on quality.",
    },
    {
      title: "Personal advice",
      description:
        "Not sure which service you need? We're happy to think along with you and advise you without obligation.",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-12 sm:pb-16 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/luxury-sports-car-wheels-close-up-dramatic-lightin.jpg"
            alt="About Us"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 sm:mb-6 text-balance animate-fade-in-up font-heading">
            About BeautifulRims
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed animate-fade-in-up [animation-delay:100ms] px-4">
            Your specialist in wheel service with a passion for perfection
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 animate-fade-in-up">
              <CardContent className="p-6 sm:p-8 lg:p-10">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6 font-heading">Our Story</h2>
                <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                  <p className="group hover:text-primary transition-colors cursor-default">
                    BeautifulRims was born from a passion for cars and an eye for detail. What started as a small
                    business has grown into a specialized company in wheel service, where quality and craftsmanship come
                    first.
                  </p>
                  <p className="group hover:text-primary transition-colors cursor-default">
                    With more than 10 years of experience in the industry, we have developed into a reliable partner for
                    individuals and businesses. Whether it's a complete restoration, a custom powder coating or
                    precision CNC work, we treat every wheel with the same care and attention.
                  </p>
                  <p className="group hover:text-primary transition-colors cursor-default">
                    Our team consists of experienced craftsmen who use their knowledge and skills daily to achieve the
                    best results. We continuously invest in the latest equipment and techniques, so we can always offer
                    our customers the highest quality.
                  </p>
                  <p className="group hover:text-primary transition-colors cursor-default">
                    At BeautifulRims it's not just about wheels, but about the complete experience. From the first
                    contact to delivery, we provide personal and professional service. Your satisfaction is our greatest
                    motivation.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-12 animate-fade-in-up">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground text-center mb-3 sm:mb-4 font-heading">
              Our Core Values
            </h2>
            <p className="text-muted-foreground text-center text-base sm:text-lg">What we stand for</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2 group animate-fade-in-up text-center"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <CardContent className="p-5 sm:p-6">
                  <div className="bg-primary/10 w-14 h-14 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center mb-4 mx-auto group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                    <value.icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary group-hover:scale-125 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 font-heading group-hover:text-primary transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-center mb-8 sm:mb-12 animate-fade-in-up font-heading">
              Why BeautifulRims?
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
              {whyUs.map((item, index) => (
                <Card
                  key={index}
                  className="bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2 group animate-fade-in-left"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <CardContent className="p-5 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-3 font-heading group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 text-balance animate-fade-in-up font-heading">
            Ready to get acquainted?
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto animate-fade-in-up [animation-delay:100ms] leading-relaxed px-4">
            Contact us or request a free quote directly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center animate-fade-in-up [animation-delay:200ms] px-4">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-base sm:text-lg px-6 sm:px-8 transition-all hover:scale-105 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/50 w-full sm:w-auto"
            >
              <Link href="/offerte">Request Quote</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-border text-foreground hover:bg-card text-base sm:text-lg px-6 sm:px-8 bg-transparent hover:border-primary transition-all w-full sm:w-auto hover:scale-105"
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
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
