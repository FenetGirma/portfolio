"use client"

import { ArrowLeft, ArrowRight } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"

const testimonials = [
  {
    id: 1,
    name: "MAEDOT ASRAT",
    role: "Project Collaborator",
    image: "/maddy.jpg",
    quote:
      "Working with Fenet was an absolute game-changer for our project. She's not just a developer, she's a true partner in innovation.",
  },
  {
    id: 2,
    name: "LIDYA GEBRETSADIK",
    role: "Project Collaborator",
    image: "/liduu.jpg",
    quote:
      "Fenet's ability to understand complex requirements and translate them into elegant solutions is remarkable.",
  }]

export default function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrevious()
      if (e.key === "ArrowRight") handleNext()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [currentIndex])

  const handleNext = () => {
    if (currentIndex < testimonials.length - 1 && !isAnimating) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1)
        setIsAnimating(false)
      }, 150)
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0 && !isAnimating) {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentIndex((prev) => prev - 1)
        setIsAnimating(false)
      }, 150)
    }
  }

  const currentTestimonial = testimonials[currentIndex]
  const nextIndex = (currentIndex + 1) % testimonials.length
  const nextTestimonial = testimonials[nextIndex]

  return (
    <section id="testimonial" className="relative min-h-screen bg-background text-primary flex flex-col items-center justify-center py-16 sm:py-20 px-4 sm:px-6">
      <div className="absolute top-6 left-6 sm:top-8 sm:left-8 z-10">
        <h2 className="font-mono text-xs sm:text-sm font-light uppercase tracking-tighter text-gray-900">— TESTIMONIALS</h2>
      </div>

      <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center pt-8 sm:pt-4">
        {/* Carousel Grid */}
        <div className="flex items-center justify-center gap-8 md:gap-12 w-full">
          {/* Main Active Testimonial Card */}
          <div
            className={`w-full max-w-[520px] md:max-w-[440px] lg:max-w-[520px] bg-white border border-gray-950 rounded-xs overflow-hidden transition-all duration-300 shadow-sm ${
              isAnimating ? "opacity-50 scale-[0.98]" : "opacity-100 scale-100"
            }`}
          >
            <div className="h-48 sm:h-56 md:h-64 w-full p-2 overflow-hidden">
              <Image
                src={currentTestimonial.image || "/placeholder.svg"}
                alt={currentTestimonial.name}
                width={520}
                height={256}
                className="w-full h-full object-cover object-[center_25%] filter grayscale contrast-105 hover:grayscale-0 transition-all duration-500"
              />
            </div>

            <div className="p-5 sm:p-6 md:p-8 space-y-3">
              <div>
                <h3 className="font-serif text-xl font-semibold text-gray-950 tracking-wide">
                  {currentTestimonial.name}
                </h3>
                <p className="font-mono text-xs text-gray-500 uppercase tracking-wider mt-0.5">
                  {currentTestimonial.role}
                </p>
              </div>

              <div className="relative pt-1">
                <span className="font-serif text-4xl text-gray-400 leading-none select-none block -mb-2">“</span>
                <p className="text-gray-950 text-xl md:text-2xl leading-snug text-balance px-2">
                  {currentTestimonial.quote}
                </p>
                <span className="font-serif text-4xl text-gray-400 leading-none select-none block text-right -mt-2">”</span>
              </div>
            </div>
          </div>

          {/* Next Preview Card (Visible on Medium+ screens) */}
          <div
            onClick={handleNext}
            className={`hidden md:block w-[260px] lg:w-[290px] bg-white border border-gray-900/40 rounded-xs overflow-hidden opacity-60 hover:opacity-90 hover:border-gray-900 transition-all duration-300 cursor-pointer scale-95 ${
              isAnimating ? "opacity-30" : ""
            }`}
            title="Next Testimonial"
          >
            <div className="h-36 md:h-40 w-full p-2 overflow-hidden">
              <Image
                src={nextTestimonial.image || "/placeholder.svg"}
                alt={nextTestimonial.name}
                width={290}
                height={160}
                className="w-full h-full object-cover object-[center_25%] filter grayscale"
              />
            </div>

            <div className="p-5 space-y-2">
              <div>
                <h4 className="font-serif text-sm font-semibold text-gray-900">{nextTestimonial.name}</h4>
                <p className="font-mono text-[10px] text-gray-500 uppercase tracking-wider">{nextTestimonial.role}</p>
              </div>

              <div className="relative">
                <p className="text-gray-600 text-xs font-light leading-relaxed line-clamp-3">
                  "{nextTestimonial.quote}"
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls & Dots */}
        <div className="flex items-center justify-between w-full max-w-[520px] mt-8 px-1">
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="p-3 rounded-full border border-gray-800 text-gray-800 hover:bg-black hover:text-white transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              onClick={handleNext}
              disabled={currentIndex === testimonials.length - 1}
              className="p-3 rounded-full border border-gray-800 bg-primary text-white hover:bg-black transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
              aria-label="Next testimonial"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!isAnimating) {
                    setIsAnimating(true)
                    setTimeout(() => {
                      setCurrentIndex(index)
                      setIsAnimating(false)
                    }, 150)
                  }
                }}
                className={`relative before:absolute before:-inset-x-1 before:-inset-y-4 before:content-[''] h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  index === currentIndex ? "w-7 bg-primary" : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
