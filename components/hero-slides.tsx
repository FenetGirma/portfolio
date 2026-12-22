"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useState } from "react"

const EVERY = 1800

// Where the moving parts sit on Prime Mart's 1440 x 840 hero.
const at = (left: number, top: number, width: number) => ({
  left: `${(left / 1440) * 100}%`,
  top: `${(top / 840) * 100}%`,
  width: `${(width / 1440) * 100}%`,
})
const PRODUCT = at(524, 366, 400)
const LABEL = at(1040, 560, 360)

/** Replays the product slider from Prime Mart's hero on top of its preview. */
export function HeroSlides({ name, count, playing }: { name: string; count: number; playing: boolean }) {
  const [slide, setSlide] = useState(1)

  useEffect(() => {
    if (!playing) return
    // Fetch every slide up front so none of them slides in blank.
    for (let i = 1; i <= count; i++) {
      new Image().src = `/projects/${name}-product-${i}.webp`
      new Image().src = `/projects/${name}-label-${i}.webp`
    }
    const timer = setInterval(() => setSlide((current) => (current % count) + 1), EVERY)
    return () => clearInterval(timer)
  }, [playing, count, name])

  // The slides have white backgrounds; multiplying makes the white disappear.
  return (
    <div aria-hidden="true" className="absolute inset-x-0 top-0 aspect-[1440/840]">
      <AnimatePresence initial={false}>
        <motion.img
          key={`product-${slide}`}
          src={`/projects/${name}-product-${slide}.webp`}
          alt=""
          draggable={false}
          initial={{ x: "45%", y: "12%", rotate: 14, opacity: 0 }}
          animate={{ x: "0%", y: "0%", rotate: 0, opacity: 1 }}
          exit={{ x: "-45%", y: "12%", rotate: -14, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={PRODUCT}
          className="absolute h-auto max-w-none mix-blend-multiply"
        />
        <motion.img
          key={`label-${slide}`}
          src={`/projects/${name}-label-${slide}.webp`}
          alt=""
          draggable={false}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={LABEL}
          className="absolute h-auto max-w-none mix-blend-multiply"
        />
      </AnimatePresence>
    </div>
  )
}
