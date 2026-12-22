"use client"

import { motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

const WORDS = ["FENET", "GIRMA"]
const LETTERS = WORDS.join("").length

// Each letter sleeps at its own angle.
const TILT = [-7, 5, -4, 8, -6, 6, -9, 4, -5, 9]
// The I waits until everyone is up, then shows off with a flip.
const SHOW_OFF = 6

// Timings, in milliseconds.
const NAP = 300
const WAKE_EACH = 50
const WAKE = 500
const FLIP = 700
const PAUSE = 150
const JUMP_EACH = 35
const JUMP = 620
const LIFT_DELAY = 380
const LIFT = 750
// How much longer the letters wait for a slow connection before jumping anyway.
const PATIENCE = 2500

// asleep -> awake -> flip (only the I) -> gone (jumping, with the screen lifting behind them)
type Phase = "asleep" | "awake" | "flip" | "gone"

const SEEN = "intro-seen"
// Runs before the first paint, so returning visitors never see a flash of the loading screen.
const SKIP_IF_SEEN = `try{if(sessionStorage.getItem("${SEEN}")||matchMedia("(prefers-reduced-motion: reduce)").matches){const l=document.currentScript.parentElement;l.style.display="none";l.classList.remove("loader-locked")}}catch(e){}`

const letter = {
  asleep: (i: number) => ({ y: "0em", rotate: TILT[i], scaleX: 1, scaleY: 1 }),
  awake: (i: number) => ({
    y: ["0em", "-0.32em", "0em"],
    rotate: [TILT[i], -TILT[i], 0],
    scaleX: [1, 0.88, 1.16, 0.95, 1],
    scaleY: [1, 1.18, 0.8, 1.07, 1],
    transition: { duration: WAKE / 1000, delay: (i * WAKE_EACH) / 1000, ease: "easeOut" as const },
  }),
  flip: {
    y: ["0em", "0.02em", "-0.95em", "0em", "0em"],
    rotate: [0, 0, 180, 360, 360],
    scaleX: [1, 1.25, 0.9, 1.3, 1],
    scaleY: [1, 0.65, 1.1, 0.7, 1],
    transition: { duration: FLIP / 1000, times: [0, 0.18, 0.5, 0.8, 1], ease: "easeInOut" as const },
  },
  gone: (i: number) => ({
    y: ["calc(0em - 0vh)", "calc(0.02em - 0vh)", "calc(0em - 130vh)"],
    rotate: [0, 0, TILT[i] * 4],
    scaleX: [1, 1.18, 0.85],
    scaleY: [1, 0.7, 1.25],
    transition: {
      duration: JUMP / 1000,
      delay: (i * JUMP_EACH) / 1000,
      times: [0, 0.32, 1],
      ease: ["easeOut" as const, "easeIn" as const],
    },
  }),
}

function Letter({ char, index, phase }: { char: string; index: number; phase: Phase }) {
  const pose = phase === "flip" && index !== SHOW_OFF ? "awake" : phase
  return (
    <motion.span
      custom={index}
      variants={letter}
      initial="asleep"
      animate={pose}
      // Letters squash against the ground, but flip around their middle.
      className={`relative block transition-colors duration-200 [-webkit-text-stroke:2px_#1a1a1a] md:[-webkit-text-stroke:3px_#1a1a1a] ${
        pose === "flip" ? "origin-center" : "origin-[50%_85%]"
      } ${phase === "asleep" ? "text-white" : "text-[#1a1a1a]"}`}
      style={{ transitionDelay: phase === "awake" ? `${index * WAKE_EACH}ms` : "0ms" }}
    >
      {char}
    </motion.span>
  )
}

/**
 * The letters of the name are asleep. They wake up with a bounce, the I does a
 * flip, then they all jump off the top of the screen and pull it up with them. The site is already loading underneath.
 */
export function LoadingScreen({ onReveal }: { onReveal: () => void }) {
  const [phase, setPhase] = useState<Phase>("asleep")
  const [locked, setLocked] = useState(true)
  const [done, setDone] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const revealRef = useRef(onReveal)
  revealRef.current = onReveal

  useEffect(() => {
    if (rootRef.current?.style.display === "none") {
      setDone(true)
      return
    }
    const timers: ReturnType<typeof setTimeout>[] = []
    const after = (ms: number, run: () => void) => timers.push(setTimeout(run, ms))

    let left = false
    const leave = () => {
      if (left) return
      left = true
      // Always shown while developing, so it can be worked on.
      if (process.env.NODE_ENV === "production") {
        try {
          sessionStorage.setItem(SEEN, "1")
        } catch {}
      }
      setPhase("gone")
      revealRef.current()
      after(LIFT_DELAY, () => setLocked(false))
      after(LIFT_DELAY + LIFT + 100, () => setDone(true))
    }

    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve()
      else window.addEventListener("load", () => resolve(), { once: true })
    })
    const patience = new Promise<void>((resolve) => after(NAP + PATIENCE, resolve))

    after(NAP, () => {
      setPhase((current) => (current === "asleep" ? "awake" : current))
      after(LETTERS * WAKE_EACH + WAKE, () => setPhase((current) => (current === "awake" ? "flip" : current)))
      after(LETTERS * WAKE_EACH + WAKE + FLIP + PAUSE, () => {
        void Promise.race([loaded, patience]).then(leave)
      })
    })

    // Impatient visitors can skip it.
    window.addEventListener("pointerdown", leave)
    window.addEventListener("keydown", leave)

    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener("pointerdown", leave)
      window.removeEventListener("keydown", leave)
    }
  }, [])

  if (done) return null

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      suppressHydrationWarning
      className={`loader-failsafe fixed inset-0 z-[100] select-none overflow-hidden ${locked ? "loader-locked" : ""}`}
    >
      <script dangerouslySetInnerHTML={{ __html: SKIP_IF_SEEN }} />
      <motion.div
        className="absolute inset-0 bg-white"
        initial={false}
        animate={{ y: phase === "gone" ? "-102%" : "0%" }}
        transition={{ duration: LIFT / 1000, delay: LIFT_DELAY / 1000, ease: [0.7, 0, 0.2, 1] }}
      >
        {/* A black hem below the screen, so its edge shows as it lifts off a white page. */}
        <div className="absolute inset-x-0 top-full h-[1.2vh] bg-black" />
      </motion.div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[0.35em] text-[25vw] font-black leading-none sm:flex-row sm:text-[11.5vw]">
        {WORDS.map((word, w) => (
          <div key={word} className="relative flex gap-[0.03em]">
            {word.split("").map((char, i) => {
              const index = w * WORDS[0].length + i
              return (
                <Letter key={index} char={char} index={index} phase={phase} />
              )
            })}
            {w === WORDS.length - 1 && (
              <span className={`absolute -top-[0.12em] left-full font-mono text-[0.16em] font-bold transition-opacity duration-150 ${phase === "asleep" ? "" : "opacity-0"}`}>
                <span className="loader-zzz absolute -left-[1em]">z</span>
                <span className="loader-zzz absolute -left-[1em] [animation-delay:-0.5s]">z</span>
                <span className="loader-zzz absolute -left-[1em] [animation-delay:-1s]">Z</span>
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
