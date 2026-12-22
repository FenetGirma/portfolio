"use client"

import {
  animate,
  cubicBezier,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from "framer-motion"
import { ArrowUpRight, MousePointerClick, X } from "lucide-react"
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
  type RefObject,
} from "react"
import { HeroSlides } from "@/components/hero-slides"
import { LiveFullScreen, LiveInFrame } from "@/components/live-site"
import { projects } from "@/components/project"

type Project = (typeof projects)[number]

// How long a sheet rests before the next one arrives, in viewport heights.
const DWELL = 0.3
// How much scrolling carries one sheet over another. At 1 it moves exactly as fast as the page.
const TRAVEL = 1
const STEP = TRAVEL + DWELL
const LAST = projects.length - 1
const LENGTH = LAST * STEP + DWELL

// Where a sheet lands along the scroll, in viewport heights.
const landingOf = (index: number) => index * STEP

// Previews are captures of the whole website, 1440px wide; this much of one fits in the frame.
const FRAME_HEIGHT = 840
const isTall = (project: Project) => project.previewHeight > FRAME_HEIGHT * 1.2

// The preview tour: hold on the hero, glide to the footer, hold, then return to the hero.
// Longer websites take longer, so they all move at the same speed (in website pixels per second).
const SPEED = 560
const HOLD_HERO = 1
const HOLD_SLIDER = 5.4 // long enough to see three slides change
const HOLD_FOOTER = 0.8
const RETURN = 1.4
const glideEase = cubicBezier(0.3, 0.1, 0.7, 0.9)

function tourOf(project: Project) {
  const glide = Math.max(4, (project.previewHeight - FRAME_HEIGHT) / SPEED)
  const hero = project.slides ? HOLD_SLIDER : HOLD_HERO
  const duration = hero + glide + HOLD_FOOTER + RETURN
  const at = (seconds: number) => seconds / duration
  return {
    duration,
    times: [0, at(hero), at(hero + glide), at(hero + glide + HOLD_FOOTER), 1],
    ease: ["linear" as const, glideEase, "linear" as const, "easeInOut" as const],
  }
}

// Moving the mouse over a preview pauses it; it carries on once the mouse has been still this long.
const RESUME_AFTER = 2500

const clamp01 = (value: number) => Math.min(1, Math.max(0, value))

// Entries still using the template URL are shown without a link.
const hasLiveSite = (url: string) => url !== "#" && !url.includes("your-portfolio-url")

const pad = (n: number) => String(n).padStart(2, "0")

// Very short screens and visitors who prefer less motion get the same sheets as a plain page.
const STACK_QUERY = "(prefers-reduced-motion: no-preference) and (min-height: 600px)"

function useStacked() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(STACK_QUERY)
      query.addEventListener("change", onChange)
      return () => query.removeEventListener("change", onChange)
    },
    () => window.matchMedia(STACK_QUERY).matches,
    () => false,
  )
}

const SCROLL_KEYS = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"]

/**
 * Keeps the page still while a live website is open. Otherwise scrolling beside the frame moves the
 * page, and so does the website itself whenever it jumps to one of its own sections.
 */
function useHoldPage(active: boolean, sheetRef: RefObject<HTMLElement | null>, onEscape: () => void, onLeave: () => void) {
  const escapeRef = useRef(onEscape)
  const leaveRef = useRef(onLeave)
  escapeRef.current = onEscape
  leaveRef.current = onLeave

  useEffect(() => {
    if (!active) return
    const top = window.scrollY
    let holding = true
    const listeners = new AbortController()
    const { signal } = listeners

    // Zooming still works.
    window.addEventListener("wheel", (event) => !event.ctrlKey && event.preventDefault(), { passive: false, signal })
    window.addEventListener("touchmove", (event) => event.touches.length === 1 && event.preventDefault(), { passive: false, signal })
    window.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Escape") escapeRef.current()
        else if (SCROLL_KEYS.includes(event.key)) event.preventDefault()
      },
      { signal },
    )
    window.addEventListener(
      "scroll",
      () => {
        if (holding && Math.abs(window.scrollY - top) > 1) window.scrollTo({ top, behavior: "instant" })
      },
      { signal },
    )
    // Tabbing on to another project lets go of the page.
    document.addEventListener(
      "focusin",
      (event) => {
        if (sheetRef.current?.contains(event.target as Node)) return
        holding = false
        leaveRef.current()
      },
      { signal },
    )
    return () => {
      holding = false
      listeners.abort()
    }
  }, [active, sheetRef])
}

/** Width of the text in ems, so CSS can stretch it across the row. */
function useWidthInEms(text: string) {
  const ref = useRef<HTMLSpanElement>(null)
  const [ems, setEms] = useState(text.length * 0.68)

  useLayoutEffect(() => {
    let cancelled = false
    const measure = () => {
      if (!cancelled && ref.current) setEms(ref.current.offsetWidth / 100)
    }
    measure()
    document.fonts.ready.then(measure)
    return () => {
      cancelled = true
    }
  }, [text])

  return { ref, ems }
}

/**
 * The screenshot frame. Clicking it, or the "Try it here" button beside it, runs the real website in place, so visitors can scroll and use it.
 * Sites that cannot be embedded open in a new tab instead.
 */
function Frame({
  project,
  live,
  inFrame,
  onOpen,
  onClose,
  held,
  setHeld,
  children,
}: {
  project: Project
  live: boolean
  inFrame: boolean
  onOpen: () => void
  onClose: () => void
  held: boolean
  setHeld: (held: boolean) => void
  children: ReactNode
}) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const badgeX = useSpring(x, { stiffness: 350, damping: 32 })
  const badgeY = useSpring(y, { stiffness: 350, damping: 32 })

  const frameClass =
    "relative block aspect-[12/7] w-full shrink-0 overflow-hidden border border-gray-950 bg-white lg:w-[min(66vw,calc((83svh-9rem)*12/7))] xl:w-[min(70vw,calc((83svh-9rem)*12/7))]"
  const shotClass = "group absolute inset-0 block h-full w-full cursor-pointer overflow-hidden text-left [container-type:size]"

  // Only a real mouse movement counts: a mouse simply resting where the preview lands should not stop it.
  const mouseRef = useRef<{ x: number; y: number } | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timerRef.current), [])
  const release = () => {
    clearTimeout(timerRef.current)
    setHeld(false)
  }
  const holdIfMoved = (clientX: number, clientY: number) => {
    const last = mouseRef.current
    mouseRef.current = { x: clientX, y: clientY }
    if (!last || (last.x === clientX && last.y === clientY)) return
    clearTimeout(timerRef.current)
    setHeld(true)
    timerRef.current = setTimeout(release, RESUME_AFTER)
  }

  if (!hasLiveSite(project.liveUrl)) {
    return (
      <div className={frameClass}>
        <div className="absolute inset-0 overflow-hidden [container-type:size]">{children}</div>
      </div>
    )
  }

  const place = (event: PointerEvent<HTMLElement>, jump: boolean) => {
    const box = event.currentTarget.getBoundingClientRect()
    if (event.pointerType === "mouse") holdIfMoved(event.clientX, event.clientY)
    x.set(event.clientX - box.left)
    y.set(event.clientY - box.top)
    if (jump) {
      badgeX.jump(x.get())
      badgeY.jump(y.get())
    }
  }
  const pointer = {
    onPointerEnter: (event: PointerEvent<HTMLElement>) => place(event, true),
    onPointerMove: (event: PointerEvent<HTMLElement>) => place(event, false),
    onPointerLeave: () => {
      mouseRef.current = null
      release()
    },
  }
  // A moving mouse gets a badge that follows it; it steps aside when the mouse rests.
  const badge = (label: string) => (
    <motion.span
      aria-hidden="true"
      style={{ x: badgeX, y: badgeY }}
      className="pointer-events-none absolute left-0 top-0 [@media(hover:none)]:hidden"
    >
      <span
        className={`-ml-14 -mt-14 flex h-28 w-28 items-center justify-center rounded-full bg-black text-center font-mono text-xs uppercase leading-snug tracking-widest text-white transition-transform duration-300 ease-out ${
          held ? "group-hover:scale-100" : ""
        } scale-0`}
      >
        {label}
      </span>
    </motion.span>
  )

  if (!project.embeds) {
    return (
      <div className={frameClass}>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className={shotClass}
          {...pointer}
        >
          {children}
          {badge("View")}
        </a>
      </div>
    )
  }

  return (
    <div className={frameClass}>
      {/* Mouse shortcut only: keyboards and screen readers get the "Try it here" button. */}
      <button type="button" tabIndex={-1} aria-hidden="true" onClick={onOpen} className={shotClass} {...pointer}>
        {children}
        {badge("Try it here")}
      </button>
      {live && inFrame && <LiveInFrame url={project.liveUrl} title={project.title} onClose={onClose} />}
      {live && !inFrame && <LiveFullScreen url={project.liveUrl} title={project.title} onClose={onClose} />}
    </div>
  )
}

function Sheet({
  project,
  index,
  stacked,
  position,
  goTo,
}: {
  project: Project
  index: number
  stacked: boolean
  position: MotionValue<number>
  goTo: (index: number, behavior: ScrollBehavior) => void
}) {
  const { ref: measureRef, ems } = useWidthInEms(project.title)

  const landing = landingOf(index)

  // The sheet slides straight up over the one before it, which stays where it is.
  const y = useTransform(position, (p) => `${index === 0 ? 0 : (1 - clamp01((p - landing) / TRAVEL + 1)) * 100}%`)

  // The outlined name fills with black as the sheet arrives.
  const unfilled = useTransform(position, [landing - 0.5, landing - 0.04], [100, -5])
  const fillClip = useMotionTemplate`inset(-10% ${unfilled}% -10% -2%)`

  const [live, setLive] = useState(false)
  const [front, setFront] = useState(false)
  const [near, setNear] = useState(index < 2)
  const [held, setHeld] = useState(false)
  const [toured, setToured] = useState(false)

  useMotionValueEvent(position, "change", (p) => {
    const isFront = p > landing - 0.08 && p < landing + DWELL + 0.35
    setFront(isFront)
    if (!isFront) setToured(false)
    // Full-page captures are large, so only keep the ones around the current sheet.
    setNear(Math.abs(p - landing) < 2.8)
    // Shut the live website down once its sheet is on its way out.
    if (live && stacked && (p < landing - 0.4 || p > landing + DWELL + 0.4)) setLive(false)
  })

  // While the sheet is in front, its preview scrolls through the website by itself.
  const glide = useMotionValue(0)
  const imageY = useMotionTemplate`calc((100cqh - 100%) * ${glide})`
  const tourRef = useRef<AnimationPlaybackControls | null>(null)
  // Opening the live site ends the tour, so closing it lands back on the hero.
  const touring = stacked && front && !live && !toured && isTall(project)

  useEffect(() => {
    if (!touring) return
    const tour = animate(glide, [0, 0, 1, 1, 0], tourOf(project))
    tourRef.current = tour
    tour.then(() => {
      if (tourRef.current !== tour) return
      tourRef.current = null
      setToured(true)
    })
    return () => {
      tourRef.current = null
      tour.stop()
      animate(glide, 0, { duration: 0.6 })
    }
  }, [touring, glide, project])

  useEffect(() => {
    if (held) tourRef.current?.pause()
    else tourRef.current?.play()
  }, [held, touring])

  // On small screens the frame is too small to use, so the site opens full screen instead.
  const tryRef = useRef<HTMLButtonElement>(null)
  const [inFrame, setInFrame] = useState(true)
  const openLive = () => {
    setInFrame(window.matchMedia("(min-width: 1024px)").matches)
    setLive(true)
    setToured(true)
  }
  const closeLive = () => {
    setLive(false)
    requestAnimationFrame(() => tryRef.current?.focus({ preventScroll: true }))
  }

  const sheetRef = useRef<HTMLLIElement>(null)
  useHoldPage(live, sheetRef, closeLive, () => setLive(false))
  const jumpTo = (target: number) => {
    setLive(false)
    // By the next frame the page is free to move again.
    requestAnimationFrame(() => goTo(target, "smooth"))
  }

  const isLive = hasLiveSite(project.liveUrl)

  // Tabbing to a link on a covered sheet should bring that sheet back into view.
  const revealOnFocus = (event: FocusEvent) => {
    if (stacked && !live && event.target.matches(":focus-visible")) goTo(index, "instant")
  }

  return (
    <li
      ref={sheetRef}
      onFocus={revealOnFocus}
      className={stacked ? "pointer-events-none absolute inset-0" : "border-t border-gray-950"}
    >
      <motion.article
        style={stacked ? { y } : undefined}
        className={`pointer-events-auto relative flex h-full flex-col bg-background px-6 pb-6 pt-3 sm:px-8 lg:pb-8 ${
          stacked ? "overflow-hidden border-t border-gray-950 will-change-transform" : ""
        }`}
      >
        <div className="flex h-8 items-center justify-between gap-6 font-mono text-xs uppercase tracking-tight text-gray-700">
          <p className="flex-1">
            <span className="font-bold text-gray-950">{pad(index + 1)}</span> / {pad(projects.length)}
          </p>
          {stacked && (
            <nav aria-label={`Jump to a project from ${project.title}`} className="hidden lg:flex">
              {projects.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  tabIndex={-1}
                  title={item.title}
                  aria-label={`Go to ${item.title}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => jumpTo(i)}
                  className="group/tick flex h-8 w-10 cursor-pointer items-center px-1"
                >
                  <span className="h-0.5 w-full bg-gray-300 transition-colors group-hover/tick:bg-gray-950 group-aria-[current]/tick:bg-gray-950" />
                </button>
              ))}
            </nav>
          )}
          <p className="flex-1 whitespace-nowrap text-right">
            {project.category} · {project.year}
          </p>
        </div>

        <h3
          style={{ "--fit": `calc((100vw - 5.5rem) / ${ems})` } as CSSProperties}
          className="relative mt-3 text-[clamp(1.875rem,9.5vw,5rem)] font-black uppercase leading-[0.95] tracking-tighter text-primary lg:mt-2 lg:whitespace-nowrap lg:text-[min(17svh,var(--fit))]"
        >
          {stacked ? (
            <>
              <span className="block text-transparent [-webkit-text-stroke:1px_#1a1a1a] lg:[-webkit-text-stroke:2px_#1a1a1a]">
                {project.title}
              </span>
              <motion.span
                aria-hidden="true"
                style={{ clipPath: fillClip }}
                className="absolute inset-0 block [-webkit-text-stroke:1px_#1a1a1a] lg:[-webkit-text-stroke:2px_#1a1a1a]"
              >
                {project.title}
              </motion.span>
            </>
          ) : (
            project.title
          )}
          <span
            ref={measureRef}
            aria-hidden="true"
            className="pointer-events-none invisible absolute left-0 top-0 whitespace-nowrap text-[100px] tracking-tighter"
          >
            {project.title}
          </span>
        </h3>

        <div className="mt-5 flex flex-col gap-5 lg:mt-auto lg:portrait:mt-6 lg:flex-row lg:items-stretch lg:justify-between lg:gap-10 lg:pt-5">
          <div className="shrink-0">
            <Frame project={project} live={live} inFrame={inFrame} onOpen={openLive} onClose={closeLive} held={held} setHeld={setHeld}>
              {(near || !stacked) && (
                <motion.div
                  style={stacked ? { y: imageY } : undefined}
                  className="relative min-h-full origin-top"
                >
                  <img
                    src={project.preview}
                    width={1440}
                    height={project.previewHeight}
                    alt={`Screenshot of the ${project.title} website`}
                    loading={stacked ? "eager" : "lazy"}
                    decoding="async"
                    className="block h-auto w-full max-w-none"
                    draggable={false}
                  />
                  {project.slides && (
                    <HeroSlides name="prime" count={project.slides} playing={stacked && front && !live} />
                  )}
                </motion.div>
              )}
            </Frame>
          </div>

          <div className="flex flex-col items-start lg:max-w-sm lg:flex-1">
            <p className="text-pretty font-mono text-base font-medium leading-normal tracking-tight text-primary sm:text-lg sm:leading-normal lg:text-base lg:leading-normal xl:text-xl xl:leading-normal">
              {project.summary}
            </p>
            {/* Lettered like the lists in the About section. */}
            <h4 className="mt-5 font-mono text-[13px] font-bold uppercase leading-none tracking-tight text-gray-950 lg:mt-6 xl:text-sm xl:leading-none">
              Features
            </h4>
            <ul className="mt-3 grid w-full grid-cols-2 gap-x-5 gap-y-2 lg:mt-4 lg:[@media(min-height:800px)]:grid-cols-1 lg:[@media(min-height:800px)]:gap-y-3">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="text-pretty font-mono text-xs uppercase leading-snug tracking-tight text-primary odd:last:col-span-full sm:text-sm sm:leading-snug lg:text-xs lg:leading-snug xl:text-sm xl:leading-snug"
                >
                  {highlight}
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-xs uppercase leading-relaxed tracking-tight text-gray-500 lg:mt-5">
              <span className="sr-only">Built with </span>
              {project.tech.join(" · ")}
            </p>
            {isLive && (
              <div className="mt-5 flex w-full flex-wrap items-center gap-x-6 gap-y-1 lg:mt-auto lg:flex-col lg:items-stretch lg:pt-5">
                {project.embeds && (
                  <button
                    ref={tryRef}
                    type="button"
                    onClick={live ? closeLive : openLive}
                    aria-label={live ? `Close the live ${project.title} site` : `Try ${project.title} live on this page`}
                    className="flex min-h-11 cursor-pointer items-center justify-between gap-3 bg-black px-5 font-mono text-xs uppercase tracking-widest text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black lg:min-h-14"
                  >
                    {live ? "Close the site" : "Try it here"}
                    {live ? <X aria-hidden="true" className="h-4 w-4" /> : <MousePointerClick aria-hidden="true" className="h-4 w-4" />}
                  </button>
                )}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} in a new tab`}
                  className="group/link inline-flex min-h-11 items-center gap-1.5 self-start font-mono text-xs tracking-tight text-gray-950 underline decoration-gray-400 underline-offset-4 hover:decoration-gray-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black lg:-mb-3"
                >
                  Open in new tab
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                  />
                </a>
              </div>
            )}
          </div>
        </div>
      </motion.article>
    </li>
  )
}

export default function ProjectSheets() {
  const trackRef = useRef<HTMLDivElement>(null)
  const stacked = useStacked()

  // -1 = the first sheet is about to appear, 0 = it has landed, then one unit per viewport height.
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start end", "end end"] })
  const position = useTransform(scrollYProgress, (p) => p * (LENGTH + 1) - 1)

  const goTo = (index: number, behavior: ScrollBehavior) => {
    if (!trackRef.current) return
    const top = trackRef.current.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (landingOf(index) + 0.03) * window.innerHeight, behavior })
  }

  return (
    <section id="projects" aria-labelledby="projects-heading" className="bg-background text-primary">
      <h2
        id="projects-heading"
        className="px-6 pb-8 pt-6 font-mono text-xs font-light uppercase tracking-tighter text-gray-900 sm:px-8 sm:pt-8 sm:text-sm"
      >
        — SELECTED PROJECTS
      </h2>
      <div ref={trackRef} className="relative" style={stacked ? { height: `${(LENGTH + 1) * 100}svh` } : undefined}>
        <ul className={stacked ? "sticky top-0 h-svh overflow-clip" : ""}>
          {projects.map((project, index) => (
            <Sheet key={project.id} project={project} index={index} stacked={stacked} position={position} goTo={goTo} />
          ))}
        </ul>
      </div>
    </section>
  )
}
