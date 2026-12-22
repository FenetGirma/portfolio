"use client"

import { motion, useInView } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const FENET = "FENET".split("")
const GIRMA = "GIRMA".split("")

// Each letter comes down at its own angle, in a jumbled order.
const TILT = [-24, 18, -14, 26, -20, 22, -28, 16, -18]
const ORDER = [2, 0, 5, 3, 7, 1, 8, 4, 6]
const EACH = 0.075
const FALL = 0.95

// The last A is late, and lands on its head.
const LATE = 9
const LATE_DELAY = 1.05
const LATE_TIME = 2.5

const SKY = "calc(0em - 80vh)"
const GROUND = "calc(0em - 0vh)"
const up = (em: number) => `calc(-${em}em - 0vh)`

// landed: how the name normally stands. waiting: out of sight. falling: coming down.
type Phase = "landed" | "waiting" | "falling"

const body = {
  landed: { x: "0em", y: GROUND, rotate: 0, scaleX: 1, scaleY: 1, opacity: 1 },
  waiting: { x: "0em", y: SKY, rotate: 0, scaleX: 1, scaleY: 1, opacity: 0, transition: { duration: 0 } },
  falling: (i: number) => {
    if (i === LATE) {
      const timing = { duration: LATE_TIME, delay: LATE_DELAY }
      return {
        // Falls, balances on its tip, crouches, hops the right way up, settles.
        y: [SKY, GROUND, GROUND, up(0.5), GROUND, GROUND],
        // Upside down it is widest at the top, so it stands clear of the M.
        x: ["0.2em", "0.2em", "0em", "0em"],
        rotate: [0, 0, -9, 8, -6, 4, 0, 0],
        scaleX: [0.92, 0.92, 1.3, 1, 1, 1.22, 0.94, 0.94, 1.25, 1],
        scaleY: [1.12, 1.12, 0.62, 1, 1, 0.72, 1.1, 1.1, 0.72, 1],
        opacity: 1,
        transition: {
          y: {
            ...timing,
            times: [0, 0.17, 0.66, 0.76, 0.86, 1],
            ease: ["easeIn" as const, "linear" as const, "easeOut" as const, "easeIn" as const, "linear" as const],
          },
          x: { ...timing, times: [0, 0.68, 0.86, 1] },
          rotate: { ...timing, times: [0, 0.24, 0.31, 0.39, 0.47, 0.54, 0.59, 1], ease: "easeInOut" as const },
          scaleX: { ...timing, times: [0, 0.165, 0.2, 0.27, 0.58, 0.65, 0.69, 0.85, 0.89, 1] },
          scaleY: { ...timing, times: [0, 0.165, 0.2, 0.27, 0.58, 0.65, 0.69, 0.85, 0.89, 1] },
          opacity: { duration: 0.01, delay: LATE_DELAY },
        },
      }
    }
    const timing = { duration: FALL, delay: ORDER[i] * EACH }
    return {
      y: [SKY, GROUND, GROUND, up(0.13), GROUND],
      rotate: [TILT[i], 0, 0, 0, 0],
      scaleX: [0.92, 0.92, 1.28, 0.95, 1, 1],
      scaleY: [1.12, 1.12, 0.62, 1.08, 1, 1],
      opacity: 1,
      transition: {
        y: {
          ...timing,
          times: [0, 0.45, 0.58, 0.78, 1],
          ease: ["easeIn" as const, "linear" as const, "easeOut" as const, "easeIn" as const],
        },
        rotate: { ...timing, times: [0, 0.45, 0.58, 0.78, 1], ease: "easeIn" as const },
        scaleX: { ...timing, times: [0, 0.44, 0.52, 0.64, 0.8, 1] },
        scaleY: { ...timing, times: [0, 0.44, 0.52, 0.64, 0.8, 1] },
        opacity: { duration: 0.01, delay: ORDER[i] * EACH },
      },
    }
  },
}

const headstand = {
  landed: { rotate: 0 },
  waiting: { rotate: 180, transition: { duration: 0 } },
  falling: {
    rotate: [180, 180, 360, 360],
    transition: { duration: LATE_TIME, delay: LATE_DELAY, times: [0, 0.66, 0.85, 1], ease: "easeInOut" as const },
  },
}

/**
 * The end of the loading screen's joke: the letters that jumped off the top of
 * the page fall back down here, the first time the visitor reaches the footer.
 */
export function LandingName() {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.9, margin: "0px 0px -8% 0px" })
  // Standing by default, so the name is there without JavaScript or with reduced motion.
  const [phase, setPhase] = useState<Phase>("landed")

  useEffect(() => {
    const below = (ref.current?.getBoundingClientRect().top ?? 0) > window.innerHeight
    if (below && !matchMedia("(prefers-reduced-motion: reduce)").matches) setPhase("waiting")
  }, [])

  useEffect(() => {
    if (inView) setPhase((current) => (current === "waiting" ? "falling" : current))
  }, [inView])

  const letter = (char: string, i: number) => (
    <motion.span
      key={i}
      custom={i}
      variants={body}
      initial={false}
      animate={phase}
      className="pointer-events-none inline-block origin-[50%_85%]"
    >
      {i === LATE ? (
        <motion.span variants={headstand} initial={false} animate={phase} className="inline-block origin-[50%_49%]">
          {char}
        </motion.span>
      ) : (
        char
      )}
    </motion.span>
  )

  return (
    <span ref={ref} aria-hidden="true" className="inline-block">
      <span className="text-stroke-inspo-hover inline-block">{FENET.map((char, i) => letter(char, i))}</span>{" "}
      <span className="inline-block text-primary">{GIRMA.map((char, i) => letter(char, FENET.length + i))}</span>
    </span>
  )
}
