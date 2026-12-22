"use client"

import { AnimatePresence, motion, useInView } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import type React from "react"

// Said once in each language when the visitor arrives, ending back where it started.
const HELLOS = ["HELLO!", "ሰላም!", "HALLO!", "HELLO!"]

function Hello() {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 1 })
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!isInView || index === HELLOS.length - 1) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setTimeout(() => setIndex(index + 1), 1400)
    return () => clearTimeout(timer)
  }, [isInView, index])

  return (
    <span ref={ref} className="relative block h-[1.5em] overflow-hidden leading-[1.5]">
      <span className="sr-only">Hello!</span>
      <AnimatePresence initial={false}>
        <motion.span
          key={index}
          aria-hidden="true"
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          {HELLOS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

/** The one first place, inked in black from left to right. */
function Winner() {
  return (
    <strong className="relative ml-1 inline-block font-bold text-gray-950">
      WINNER
      <motion.span
        aria-hidden="true"
        initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, delay: 1.1, ease: [0.7, 0, 0.2, 1] }}
        className="absolute -inset-x-1.5 -inset-y-0.5 bg-black px-1.5 py-0.5 text-white"
      >
        WINNER
      </motion.span>
    </strong>
  )
}

function ColumnSection({ title, items, delay }: { title: string; items: (string | React.ReactNode)[]; delay: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-5"
    >
      <h3 className="font-mono text-[13px] lg:text-sm uppercase tracking-tight text-gray-950 font-bold">{title}</h3>
      <div className="space-y-3">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.6, delay: delay + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-mono text-[15px] lg:text-[clamp(15px,1.11vw,18px)] tracking-tight text-primary hover:text-gray-950 transition-colors cursor-default"
          >
            {item}
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative min-h-screen bg-background text-primary"
    >
      <div className="absolute top-6 left-6 sm:top-8 sm:left-8 z-10">
        <h2 className="font-mono text-xs sm:text-sm font-light uppercase tracking-tighter text-gray-900">— ABOUT ME</h2>
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-[0.2fr_2.2fr_3.4fr] min-h-screen items-center py-16 lg:py-20 px-6 lg:px-0 gap-12 lg:gap-0 pt-24 lg:pt-20">
        {/* Empty left column */}
        <div className="hidden lg:block" />

        {/* Middle column with image and content */}
        <div className="flex flex-col items-center space-y-7 w-full">
          <motion.div
            initial={{ opacity: 0, y: -60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-64 sm:w-80 md:w-96 lg:w-[30rem] h-auto overflow-hidden rounded-sm drop-shadow-md"
          >
            {/* The picture has more empty space on its right, so it is nudged to sit centred. */}
            <img src="/fenet.png" alt="Portrait" className="w-full h-auto object-contain translate-x-[6.9%]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-center space-y-6 max-w-lg px-4"
          >
            <div className="space-y-2">
              <h3 className="font-mono text-xl sm:text-2xl lg:text-[1.7rem] font-normal tracking-wide"><Hello /></h3>
              <h1 className="font-mono text-[1.6rem] sm:text-[2rem] md:text-[2.5rem] lg:text-[clamp(2rem,2.8vw,2.9rem)] font-normal whitespace-nowrap tracking-wide">I'M FENET GIRMA</h1>
            </div>

            <div className="flex items-center justify-center gap-3">
              <h4 className="font-mono text-[15px] sm:text-[17px] font-normal tracking-wide text-gray-950">MY EXPERIENCE</h4>
              <svg className="w-4 h-4 text-gray-400 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>

            <p className="font-mono text-balance text-[13px] sm:text-[15px] leading-relaxed text-gray-800 uppercase font-medium">
              A SOFTWARE ENGINEER PASSIONATE ABOUT BUILDING INTUITIVE, PURPOSEFUL, AND IMPACTFUL DIGITAL EXPERIENCES.
            </p>
          </motion.div>
        </div>

        {/* Four Column Alignment Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-[1.5fr_1fr] gap-x-8 lg:gap-x-12 gap-y-10 lg:gap-y-14 w-full lg:pl-12 lg:pr-8">
          <ColumnSection
            title="WHAT I DO"
            items={[
              "FRONTEND DEVELOPMENT",
              "FULL-STACK DEVELOPMENT",
              "UI / UX DESIGN",
              "PRODUCT DEVELOPMENT",
            ]}
            delay={0.2}
          />

          <ColumnSection
            title="SKILLS & TOOLS"
            items={[
              "HTML · CSS · JAVASCRIPT",
              "REACT · NEXT.JS",
              "TAILWIND CSS",
              "NESTJS · EXPRESS",
              "SPRING BOOT · FIGMA",
            ]}
            delay={0.5}
          />

          <ColumnSection
            title="ACHIEVEMENTS"
            items={[
              <span key="a0">BRUH ENAT HACKATHON – <Winner /></span>,
              <span key="a1">ALX HOSPITALITY HACKATHON – <strong className="font-bold text-gray-950">RUNNER UP</strong></span>,
              <span key="a2">REBOOT THE EARTH HACKATHON – <strong className="font-bold text-gray-950">3RD PLACE</strong></span>,
              <span key="a3">AI FOR IMPACT HACKATHON – <strong className="font-bold text-gray-950">SEMIFINALIST</strong></span>,
              <span key="a4">YENEGEW KEN HACKATHON – <strong className="font-bold text-gray-950">RUNNER UP</strong></span>,
            ]}
            delay={0.4}
          />

          <ColumnSection
            title="PROJECTS"
            items={[
              <div key="p1" className="space-y-0.5">
                <div className="font-bold text-gray-950">DEGSON</div>
                <div className="text-[13px] text-gray-500">BLOCKCHAIN EVENT MANAGEMENT</div>
              </div>,
              <div key="p2" className="space-y-0.5">
                <div className="font-bold text-gray-950">FORMULA PRACTICE APP</div>
                <div className="text-[13px] text-gray-500">EDUCATIONAL MOBILE APP</div>
              </div>,
              <div key="p3" className="space-y-0.5">
                <div className="font-bold text-gray-950">COLLEGE ACCESS</div>
                <div className="text-[13px] text-gray-500">EDUCATIONAL PLATFORM</div>
              </div>,
            ]}
            delay={0.3}
          />
        </div>
      </div>
    </section>
  )
}
