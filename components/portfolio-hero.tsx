"use client"

import type React from "react"
import { Github, Linkedin, Download } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { motion, useScroll, useTransform } from "framer-motion"

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Testimonials", href: "#testimonial" },
  { label: "Contact", href: "#contact" },
]

export function PortfolioHero() {
  const { scrollYProgress } = useScroll()

  // High-end parallax transforms on scroll
  const textParallaxY = useTransform(scrollYProgress, [0, 0.4], [0, 60])
  const imageParallaxY = useTransform(scrollYProgress, [0, 0.4], [0, -30])
  const opacity = useTransform(scrollYProgress, [0, 0.45], [1, 0])

  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <div className="relative flex min-h-screen flex-col px-6 py-8 md:px-12 md:py-12">
        <motion.header
          className="relative z-10 mb-16 flex items-center justify-between max-[379px]:flex-col max-[379px]:items-start max-[379px]:gap-5 border-b border-black/8 pb-6 md:mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-8">
            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.a
                href="https://github.com/FenetGirma"
                target="_blank"
                rel="noopener noreferrer"
                className="relative before:absolute before:-inset-x-2 before:-inset-y-3 before:content-[''] text-gray-900 hover:text-black transition-all"
                aria-label="GitHub"
                whileHover={{ scale: 1.2, rotate: 6 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="h-5 w-5 md:h-6 md:w-6" />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/fenet-girma-6720522a2/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative before:absolute before:-inset-x-2 before:-inset-y-3 before:content-[''] text-gray-900 hover:text-black transition-all"
                aria-label="LinkedIn"
                whileHover={{ scale: 1.2, rotate: -6 }}
                whileTap={{ scale: 0.95 }}
              >
                <Linkedin className="h-5 w-5 md:h-6 md:w-6" />
              </motion.a>
            </motion.div>
          </div>

          <nav className="w-full">
            <div className="flex justify-end max-[379px]:justify-between gap-3 sm:gap-6 md:gap-12">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  className="relative before:absolute before:-inset-x-1.5 before:-inset-y-3.5 before:content-[''] font-serif text-[11px] sm:text-xs md:text-sm uppercase text-gray-800 transition-colors duration-300 hover:text-black"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
                  whileHover={{ y: -3 }}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>
          </nav>
        </motion.header>

        <motion.div className="relative z-10 flex flex-1 flex-col justify-center" style={{ opacity }}>
          <motion.p
            className="mb-3 font-sans text-xs font-light uppercase tracking-[0.3em] text-primary/70 md:text-sm"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Full Stack Developer
          </motion.p>

          {/* Title Section with Staggered Kinetic Masks & Parallax */}
          <motion.div className="mb-6 md:mb-10 overflow-hidden relative z-0" style={{ y: textParallaxY }}>
            <h1 className="font-sans text-[9vw] sm:text-[10vw] md:text-[11vw] lg:text-[12vw] font-black leading-none tracking-tighter select-none uppercase whitespace-nowrap">
              <span className="inline-block cursor-default">
                {"FENET".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.35 + index * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{
                      y: -10,
                      scale: 1.06,
                      transition: { type: "spring", stiffness: 350, damping: 15 },
                    }}
                    className="inline-block text-stroke-inspo-hover"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
              <span>&nbsp;</span>
              <span className="inline-block text-primary cursor-default">
                {"GIRMA".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.55 + index * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{
                      y: -10,
                      scale: 1.06,
                      transition: { type: "spring", stiffness: 350, damping: 15 },
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h1>
          </motion.div>

          <div className="grid w-full grid-cols-1 md:grid-cols-[1.35fr_1fr] lg:grid-cols-[0.5fr_3.5fr_1.5fr] md:items-end gap-3 md:gap-4 -mt-2 md:-mt-8 lg:-mt-12 relative z-10">
            <div className="hidden lg:block" />

            {/* Central Portrait - Big, Grand & Perfectly Centered */}
            <motion.div
              className="flex justify-center items-center md:max-lg:-ml-10 md:max-lg:w-[calc(100%+6rem)]"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              style={{ y: imageParallaxY }}
            >
              <motion.div
                className="relative overflow-hidden rounded-sm drop-shadow-xl w-full max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl flex justify-center"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              >
                <motion.div
                  initial={{ scale: 1.25 }}
                  animate={{ scale: 1.10 }}
                  transition={{ duration: 1.4, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full flex justify-center"
                >
                  <Image
                    src="/fenet.png"
                    alt="Fenet Girma"
                    width={1200}
                    height={1200}
                    className="h-auto w-full object-contain mx-auto scale-[1.10] origin-center max-md:translate-x-[6.9%]"
                    priority
                  />
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              className="flex flex-col justify-end gap-5 md:-ml-6 lg:-ml-32 mt-6 md:mt-0 max-w-lg pb-2 z-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Section Tag */}
             
              {/* Editorial Typography Headline */}
              <div className="space-y-1 font-sans text-black">
                <p className="text-[12px] font-mono uppercase tracking-[0.3em] font-bold text-black/80">
                  I BUILD
                </p>

                <div className="py-1">
                  <h2 className="text-3xl sm:text-4xl md:text-[2.1rem] lg:text-[2.6rem] font-black uppercase tracking-tight leading-[0.95]">
                    ENGAGING
                  </h2>
                  <div className="flex items-baseline gap-2.5 my-0.5">
                    <span className="font-serif italic text-4xl sm:text-5xl md:text-5xl font-normal text-black/50">&</span>
                    <h2 className="text-3xl sm:text-4xl md:text-[2.1rem] lg:text-[2.6rem] font-black uppercase tracking-tight leading-[0.95]">
                      INTUITIVE
                    </h2>
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-[1.7rem] lg:text-4xl font-black uppercase tracking-tight leading-none text-black/90">
                    WEB EXPERIENCES.
                  </h2>
                </div>
              </div>

              {/* Recruiter-Focused Capability Matrix */}
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2 text-[10.5px] font-mono tracking-wider uppercase text-black/75 border-y border-black/10 py-3">
                <span>FRONTEND DEVELOPMENT</span>
                <span>FULL-STACK SYSTEMS</span>
                <span>PRODUCT THINKING</span>
                <span>USER-CENTERED DESIGN</span>
              </div>

              {/* Brief Summary Paragraph */}
              <p className="font-sans text-xs sm:text-sm text-black/75 leading-relaxed tracking-tight">
                I combine design and functionality to create digital experiences that are intuitive, purposeful, and enjoyable to use.
              </p>

              {/* Action Buttons: View Projects + Resume */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 }}
                className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1"
              >
                <Button
                  size="lg"
                  className="group w-fit gap-2 rounded-none bg-black px-5 py-3.5 sm:px-7 sm:py-5 font-mono text-[10.5px] sm:text-xs uppercase tracking-widest text-white transition-all duration-300 hover:bg-black/90 hover:shadow-lg relative overflow-hidden"
                  asChild
                >
                  <a href="#projects">
                    <span className="relative z-10 text-white">[ VIEW PROJECTS → ]</span>
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="group w-fit gap-2 rounded-none border border-black/20 bg-transparent px-4 py-3.5 sm:px-6 sm:py-5 font-mono text-[10.5px] sm:text-xs uppercase tracking-widest text-black transition-all duration-300 hover:bg-black hover:text-white relative overflow-hidden"
                  asChild
                >
                  <a href="/Fenet%20Girma.pdf" target="_blank" rel="noopener noreferrer">
                    <Download className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
                    <span className="relative z-10">[ RESUME ↓ ]</span>
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Subtle Animated Background Elements */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        <motion.div
          className="absolute -top-1/2 -left-1/4 w-1/2 h-1/2 bg-black/[0.015] rounded-full blur-3xl"
          animate={{
            x: [0, 80, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 22,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute -bottom-1/2 -right-1/4 w-1/2 h-1/2 bg-black/[0.015] rounded-full blur-3xl"
          animate={{
            x: [0, -80, 0],
            y: [0, -40, 0],
          }}
          transition={{
            duration: 26,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </div>
  )
}

