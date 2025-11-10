"use client"

import type React from "react"
import Image from "next/image"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Navigation } from "@/components/navigation"
import { Upload } from "lucide-react"

export default function OffertePage() {
  const [showOtherService, setShowOtherService] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files).slice(0, 5)
      setSelectedFiles(filesArray)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="relative pt-32 pb-12 sm:pb-16 lg:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/high-end-luxury-car-wheel-close-up-dark-automotive.jpg"
            alt="Request Quote"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 sm:pb-16 lg:pb-20">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8 sm:mb-12 animate-fade-in-up">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-3 sm:mb-4 font-heading">
                Request your free quote
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed px-2">
                Fill in the details below and upload photos of your wheels for an accurate price quote.
              </p>
            </div>

            <Card className="bg-card border-border shadow-2xl shadow-secondary/20 animate-fade-in-up [animation-delay:100ms] overflow-hidden">
              <CardContent className="p-6 sm:p-8 lg:p-10">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Contact Information Section */}
                  <div className="space-y-4 animate-fade-in-left [animation-delay:200ms]">
                    <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-4 font-heading">
                      Contact Information
                    </h2>

                    <div>
                      <Label htmlFor="name" className="text-foreground text-sm sm:text-base">
                        Name
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        required
                        className="bg-background border-border text-foreground text-sm sm:text-base transition-all hover:border-primary focus:border-primary hover:shadow-md"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-foreground text-sm sm:text-base">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        className="bg-background border-border text-foreground text-sm sm:text-base transition-all hover:border-primary focus:border-primary hover:shadow-md"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone" className="text-foreground text-sm sm:text-base">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        className="bg-background border-border text-foreground text-sm sm:text-base transition-all hover:border-primary focus:border-primary hover:shadow-md"
                        placeholder="06 12345678"
                      />
                    </div>
                  </div>

                  {/* Service Details Section */}
                  <div className="space-y-4 animate-fade-in-left [animation-delay:300ms]">
                    <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-4 font-heading">
                      Service Details
                    </h2>

                    <div>
                      <Label className="text-foreground text-sm sm:text-base mb-3 block">
                        Choose the desired service(s)
                      </Label>
                      <div className="space-y-2 sm:space-y-3">
                        {[
                          { id: "poedercoaten", label: "Powder Coating" },
                          { id: "cnc", label: "CNC Machining" },
                          { id: "richten", label: "Straightening" },
                          { id: "ontlakken", label: "Stripping & Blasting" },
                          { id: "reparatie", label: "Repair" },
                        ].map((service) => (
                          <div
                            key={service.id}
                            className="flex items-center space-x-2 group cursor-pointer hover:scale-105 transition-transform duration-200"
                          >
                            <Checkbox
                              id={service.id}
                              className="hover:bg-primary hover:border-primary transition-colors"
                            />
                            <label
                              htmlFor={service.id}
                              className="text-foreground cursor-pointer text-sm sm:text-base group-hover:text-primary transition-colors"
                            >
                              {service.label}
                            </label>
                          </div>
                        ))}
                        <div className="flex items-center space-x-2 group cursor-pointer hover:scale-105 transition-transform duration-200">
                          <Checkbox
                            id="anders"
                            onCheckedChange={(checked) => setShowOtherService(checked as boolean)}
                            className="hover:bg-primary hover:border-primary transition-colors"
                          />
                          <label
                            htmlFor="anders"
                            className="text-foreground cursor-pointer text-sm sm:text-base group-hover:text-primary transition-colors"
                          >
                            Other
                          </label>
                        </div>
                        {showOtherService && (
                          <Input
                            type="text"
                            className="bg-background border-border text-foreground mt-2 text-sm sm:text-base transition-all hover:border-primary focus:border-primary animate-fade-in-down"
                            placeholder="Describe the desired service"
                          />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Wheel Specifications Section */}
                  <div className="space-y-4 animate-fade-in-left [animation-delay:400ms]">
                    <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-4 font-heading">
                      Wheel Specifications
                    </h2>

                    <div>
                      <Label htmlFor="aantal" className="text-foreground text-sm sm:text-base">
                        Number of wheels
                      </Label>
                      <Select>
                        <SelectTrigger
                          id="aantal"
                          className="bg-background border-border text-foreground text-sm sm:text-base transition-all hover:border-primary hover:shadow-md"
                        >
                          <SelectValue placeholder="Select number" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1</SelectItem>
                          <SelectItem value="2">2</SelectItem>
                          <SelectItem value="3">3</SelectItem>
                          <SelectItem value="4">4</SelectItem>
                          <SelectItem value="anders">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="maat" className="text-foreground text-sm sm:text-base">
                        Wheel size (in inches)
                      </Label>
                      <Select>
                        <SelectTrigger
                          id="maat"
                          className="bg-background border-border text-foreground text-sm sm:text-base transition-all hover:border-primary hover:shadow-md"
                        >
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="15">15"</SelectItem>
                          <SelectItem value="16">16"</SelectItem>
                          <SelectItem value="17">17"</SelectItem>
                          <SelectItem value="18">18"</SelectItem>
                          <SelectItem value="19">19"</SelectItem>
                          <SelectItem value="20">20"</SelectItem>
                          <SelectItem value="21">21"</SelectItem>
                          <SelectItem value="22+">22+"</SelectItem>
                          <SelectItem value="anders">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="merk" className="text-foreground text-sm sm:text-base">
                        Car/wheel brand and type (optional)
                      </Label>
                      <Input
                        id="merk"
                        type="text"
                        className="bg-background border-border text-foreground text-sm sm:text-base transition-all hover:border-primary focus:border-primary hover:shadow-md"
                        placeholder="E.g. BMW 3-series, OZ Racing"
                      />
                    </div>
                  </div>

                  {/* Upload Photos Section */}
                  <div className="space-y-4 animate-fade-in-left [animation-delay:500ms]">
                    <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-4 font-heading">
                      Upload Photos
                    </h2>

                    <div>
                      <Label htmlFor="photos" className="text-foreground text-sm sm:text-base">
                        Upload photos of the damage or your current wheels (Max. 5 photos)
                      </Label>
                      <div className="mt-2">
                        <label
                          htmlFor="photos"
                          className="flex flex-col items-center justify-center w-full h-32 border-2 border-border border-dashed rounded-lg cursor-pointer bg-background hover:bg-primary/5 hover:border-primary transition-all duration-300 group"
                        >
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <Upload className="w-10 h-10 mb-2 text-muted-foreground group-hover:text-primary group-hover:scale-110 transition-all duration-300" />
                            <p className="mb-2 text-xs sm:text-sm text-muted-foreground group-hover:text-primary transition-colors">
                              <span className="font-semibold">Click to upload</span> or drag files here
                            </p>
                            <p className="text-xs text-muted-foreground">PNG, JPG or JPEG (MAX. 5 files)</p>
                          </div>
                          <input
                            id="photos"
                            type="file"
                            className="hidden"
                            multiple
                            accept="image/*"
                            onChange={handleFileChange}
                          />
                        </label>
                      </div>
                      {selectedFiles.length > 0 && (
                        <div className="mt-2 p-4 bg-primary/5 rounded-lg border border-primary/30 animate-fade-in-down">
                          <p className="text-sm text-foreground font-semibold mb-2">
                            {selectedFiles.length} file(s) selected:
                          </p>
                          <ul className="text-xs text-muted-foreground space-y-1">
                            {selectedFiles.map((file, index) => (
                              <li key={index} className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-primary rounded-full" />
                                {file.name}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <p className="text-xs sm:text-sm text-muted-foreground mt-2 italic">
                        Clear photos help us make the best quote.
                      </p>
                    </div>
                  </div>

                  {/* Description Section */}
                  <div className="space-y-4 animate-fade-in-left [animation-delay:600ms]">
                    <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-4 font-heading">Description</h2>

                    <div>
                      <Label htmlFor="description" className="text-foreground text-sm sm:text-base">
                        Additional comments or description of the damage/wish
                      </Label>
                      <Textarea
                        id="description"
                        rows={5}
                        className="bg-background border-border text-foreground text-sm sm:text-base transition-all hover:border-primary focus:border-primary hover:shadow-md resize-none"
                        placeholder="Describe any specific wishes or details about the damage here..."
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-base sm:text-lg py-5 sm:py-6 transition-all hover:scale-105 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/50 animate-fade-in-up [animation-delay:700ms] font-semibold"
                  >
                    Request Quote
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
