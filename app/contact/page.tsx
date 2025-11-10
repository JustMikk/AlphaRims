import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { MapPin, Mail, Clock, Phone } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function ContactPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Address",
      content: ["Mockstreet 10", "1010MM Mocktown", "Netherlands"],
      link: null,
    },
    {
      icon: Mail,
      title: "Email",
      content: ["beautifulrims@outlook.com"],
      link: "mailto:beautifulrims@outlook.com",
    },
    {
      icon: Clock,
      title: "Opening Hours",
      content: ["Monday - Friday: 08:00 - 17:00", "Saturday: By appointment", "Sunday: Closed"],
      link: null,
    },
    {
      icon: Phone,
      title: "Phone Contact",
      content: ["Call or email us for questions", "or to make an appointment."],
      link: null,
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
            alt="Contact"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 sm:mb-6 text-balance animate-fade-in-up font-heading">
            Get In Touch
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed animate-fade-in-up [animation-delay:100ms] px-4">
            Do you have questions or would you like to make an appointment? We are here for you!
          </p>
        </div>
      </section>

      {/* Contact Info & Map Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="space-y-4 sm:space-y-6">
              {contactInfo.map((info, index) => (
                <Card
                  key={index}
                  className="bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2 animate-fade-in-left group"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <CardContent className="p-5 sm:p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                        <info.icon className="w-6 h-6 text-primary group-hover:scale-125 transition-transform duration-300" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2 font-heading group-hover:text-primary transition-colors">
                          {info.title}
                        </h3>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="text-sm sm:text-base text-muted-foreground hover:text-primary transition-colors duration-300 break-all"
                          >
                            {info.content[0]}
                          </a>
                        ) : (
                          <div className="text-sm sm:text-base text-muted-foreground leading-relaxed space-y-1">
                            {info.content.map((line, idx) => (
                              <p key={idx}>{line}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              <Button
                asChild
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-base sm:text-lg transition-all hover:scale-105 hover:-translate-y-2 hover:shadow-lg hover:shadow-primary/50 font-semibold animate-fade-in-up [animation-delay:350ms]"
              >
                <Link href="/offerte">Request Quote Directly</Link>
              </Button>
            </div>

            {/* Map Section */}
            <div className="lg:sticky lg:top-24 h-fit animate-fade-in-right [animation-delay:200ms]">
              <Card className="bg-card border-border overflow-hidden shadow-2xl shadow-secondary/30 hover:shadow-2xl hover:shadow-primary/20 transition-shadow duration-300">
                <CardContent className="p-0">
                  <div className="aspect-square lg:aspect-auto lg:h-[600px]">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2449.8!2d5.7!3d51.9!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c7a0e0e0e0e0e0%3A0x0!2sExpeditieweg%208F%2C%206673DV%20Andelst!5e0!3m2!1snl!2snl!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="BeautifulRims Location"
                      className="hover:contrast-125 transition-all duration-300"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Directions Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 animate-fade-in-up">
              <CardContent className="p-6 sm:p-8 lg:p-10">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4 sm:mb-6 font-heading">Directions</h2>
                <div className="text-sm sm:text-base text-muted-foreground leading-relaxed space-y-3">
                  <p className="group hover:text-primary transition-colors cursor-default">
                    BeautifulRims is easily accessible from the A15 and A50. Take the Andelst exit and follow the signs
                    towards the industrial area.
                  </p>
                  <p className="group hover:text-primary transition-colors cursor-default">
                    We are located at Expeditieweg 8F, a modern business location with ample parking for our customers.
                  </p>
                  <p className="font-semibold text-foreground bg-primary/10 p-4 rounded-lg border border-primary/30 hover:bg-primary/20 transition-all duration-300">
                    Tip: Make an appointment in advance, so we can reserve enough time for you and you can be helped
                    immediately.
                  </p>
                </div>
              </CardContent>
            </Card>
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
