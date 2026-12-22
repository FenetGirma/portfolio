"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { ArrowUpRight, X } from "lucide-react"
import Link from "next/link"
import { LandingName } from "@/components/landing-name"

const EMAIL = "fenutigist@gmail.com"

export default function ContactHero() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [emailOpened, setEmailOpened] = useState(false)
  // Set in the browser, so the page never shows the time it was built.
  const [time, setTime] = useState("")
  useEffect(() => {
    setTime(new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false }))
  }, [])
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    acceptedPrivacy: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Opens the visitor's own email app with the message already written.
    const subject = `Portfolio message from ${formData.name}`
    const body = `${formData.message}\n\n${formData.name}\n${formData.email}`.replace(/\r?\n/g, "\r\n")
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setEmailOpened(true)
  }

  return (
    <section id="contact">
      {/* Main Hero Section */}
      <div className="relative min-h-screen overflow-clip bg-background flex flex-col font-mono text-primary">
        <div className="absolute top-6 left-6 sm:top-8 sm:left-8 z-10">
          <h2 className="font-mono text-xs sm:text-sm font-light uppercase tracking-tighter text-gray-900">— CONTACT</h2>
        </div>
        {/* Right Contact Info */}
        <div className="pt-16 sm:pt-12 px-6 sm:px-8 md:px-12 flex flex-col items-start sm:items-end gap-4 sm:gap-6 text-xs sm:text-sm">
          <div className="text-left sm:text-right">
            <a
              href="tel:+251970386940"
              className="block py-1 text-base sm:text-lg md:text-xl font-bold text-gray-900 hover:text-black hover:scale-[1.02] transition-all"
            >
              +251 970386940
            </a>
            <a
              href="mailto:fenutigist@gmail.com"
              className="block py-1 text-sm sm:text-base md:text-lg font-bold text-gray-900 hover:text-black hover:scale-[1.02] transition-all"
            >
              fenutigist@gmail.com
            </a>
          </div>

          <div className="flex flex-wrap gap-4 sm:gap-6 text-[11px] sm:text-xs uppercase tracking-wider font-medium text-gray-900">
            <a
              href="https://t.me/fenuItefaq"
              target="_blank"
              rel="noopener noreferrer"
              className="relative before:absolute before:-inset-x-1.5 before:-inset-y-3.5 before:content-[''] flex items-center gap-1 underline decoration-gray-900 hover:text-black hover:font-bold transition-all"
            >
              TELEGRAM <ArrowUpRight className="w-3 h-3" />
            </a>
            <a
              href="https://github.com/FenetGirma"
              target="_blank"
              rel="noopener noreferrer"
              className="relative before:absolute before:-inset-x-1.5 before:-inset-y-3.5 before:content-[''] flex items-center gap-1 underline decoration-gray-900 hover:text-black hover:font-bold transition-all"
            >
              GITHUB <ArrowUpRight className="w-3 h-3" />
            </a>

            <a
              href="https://www.linkedin.com/in/fenet-girma-6720522a2/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative before:absolute before:-inset-x-1.5 before:-inset-y-3.5 before:content-[''] flex items-center gap-1 underline decoration-gray-900 hover:text-black hover:font-bold transition-all"
            >
              LINKEDIN <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          <address className="not-italic text-left sm:text-right text-[11px] sm:text-xs leading-relaxed mt-2 sm:mt-8 text-gray-800">
            Address:
            <br />
            ADDIS ABABA, ETHIOPIA
            <br />
          </address>
        </div>

        {/* Center Large Name */}
        <main className="flex-1 flex items-center justify-center px-4 md:px-8 py-8 sm:py-0">
          <button
            onClick={() => {
              setEmailOpened(false)
              setIsFormOpen(true)
            }}
            aria-label="Fenet Girma, get in touch"
            className="text-[10vw] sm:text-[10vw] md:text-[11vw] font-sans font-black leading-none tracking-tighter hover:scale-[1.02] transition-all cursor-pointer select-none whitespace-nowrap"
          >
            <LandingName />
          </button>
        </main>

        {/* Bottom Info Bar */}
        <footer className="flex flex-col xl:flex-row items-center justify-between gap-2 xl:gap-6 px-6 sm:px-8 md:px-12 pb-6 sm:pb-8 text-xs">
          <div className="flex flex-wrap justify-center gap-x-4 max-[359px]:gap-x-2 max-[359px]:text-[11px] max-[359px]:tracking-normal sm:gap-x-8 md:gap-x-12 text-gray-900 font-medium text-xs sm:text-sm tracking-wider sm:tracking-widest">
            <Link
              href="https://www.linkedin.com/in/fenet-girma-6720522a2/"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 hover:text-black hover:font-bold transition-colors"
            >
              [ LINKEDIN ]
            </Link>
            <Link
              href="https://github.com/FenetGirma"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 hover:text-black hover:font-bold transition-colors"
            >
              [ GITHUB ]
            </Link>
            <Link
              href="https://t.me/fenuItefaq"
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 hover:text-black hover:font-bold transition-colors"
            >
              [ TELEGRAM ]
            </Link>
          </div>

          <div className="flex flex-wrap justify-center xl:justify-end gap-x-3 gap-y-1.5 sm:gap-x-6 md:gap-x-12 text-center xl:text-right text-[11px] sm:text-xs text-gray-600">
            <span>
              ADDIS ABABA, ETHIOPIA: (GMT+3){" "}
              {time}
            </span>
            <span>DEVELOPMENT – MM</span>
            <span>© All Right Reserved. {new Date().getFullYear()}</span>
          </div>
        </footer>
      </div>

      {isFormOpen && (
        <>
          {/* Backdrop */}
          <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={() => setIsFormOpen(false)} />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-background border border-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-lg">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 md:p-8  sticky top-0 bg-background">
                <h2 className="text-2xl md:text-3xl font-sans font-bold">Get in touch</h2>
                <button
                  onClick={() => setIsFormOpen(false)}
                  className="p-2 hover:opacity-60 transition-opacity"
                  aria-label="Close form"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6 md:p-8 space-y-8 font-mono">
                {/* Contact Info */}
                <div className="grid md:grid-cols-2 gap-8 md:gap-12 pb-8 border-b border-border">
                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Email</h3>
                    <a
                      href="mailto:fenutigist@gmail.com"
                      className="text-lg md:text-xl underline hover:opacity-60 transition-opacity"
                    >
                      fenutigist@gmail.com
                    </a>
                  </div>

                  <div>
                    <h3 className="text-xs uppercase tracking-wider text-muted-foreground mb-4">Social Media</h3>
                    <div className="space-y-2">
                      <a
                        href="https://www.linkedin.com/in/fenet-girma-6720522a2/"
                        className="flex items-center gap-2 text-lg md:text-xl hover:opacity-60 transition-opacity"
                      >
                        LinkedIn <ArrowUpRight className="w-4 h-4" />
                      </a>
                      <a
                        href="https://github.com/FenetGirma"
                        className="flex items-center gap-2 text-lg md:text-xl hover:opacity-60 transition-opacity"
                      >
                        GitHub <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-xs uppercase tracking-wider text-muted-foreground">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent border-b border-border pb-2 focus:outline-none focus:border-foreground transition-colors text-base"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-xs uppercase tracking-wider text-muted-foreground">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent border-b border-border pb-2 focus:outline-none focus:border-foreground transition-colors text-base"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-xs uppercase tracking-wider text-muted-foreground">
                      Message
                    </label>
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={4}
                      className="w-full bg-transparent border-b border-border pb-2 focus:outline-none focus:border-foreground transition-colors resize-none text-base"
                      required
                    />
                  </div>

                 

                  <button
                    type="submit"
                    className="group flex items-center gap-2 text-sm uppercase tracking-wider hover:opacity-60 transition-opacity pt-4"
                  >
                    Submit <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <p role="status" className="text-sm leading-relaxed text-foreground">
                    {emailOpened &&
                      `Almost there: press send in the email that just opened. Nothing opened? Copy your message and send it to ${EMAIL}.`}
                  </p>
                </form>
              </div>
            </div>
          </div>
        </>
      )}
    </section>  
  )
}
