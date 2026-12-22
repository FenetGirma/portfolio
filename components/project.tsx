"use client"

import type React from "react"
import { useState, useRef, useEffect, useCallback } from "react"
import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react"

export const projects = [
  {
  id: 1,
  title: "Levure Bakery",
  year: "2023",
  category: "Bakery Website",
  description: "A French bakery and patisserie website showcasing breakfast, lunch, gourmet coffee, pastries, and bread made with organic ingredients and traditional techniques.",
  tech: ["Next.js", "Vercel", "Tailwind CSS"],
  image: "/levure.png", // replace with a real screenshot URL
  summary: "A website for a French bakery and patisserie.", // the short version shown beside the preview
  highlights: ["Browse baked goods by category", "See what goes into each bread", "Add to a cart with a running total", "Find opening hours and directions"],
  preview: "/projects/levure.webp", // the whole live site, 1440px wide
  previewHeight: 5700,
  liveUrl: "https://levure-bakery.vercel.app/",
  embeds: true, // can the live site run inside this page?
  githubUrl: "#", // add GitHub repo if available
  },
  {
  id: 2,
  title: "Prime Mart & Cosmetics",
  year: "2025",
  category: "E-Commerce",
  description: "A modern e-commerce website for Prime Mart & Cosmetics, featuring product browsing, secure checkout, and responsive design for all devices.",
  tech: ["Next.js", "TypeScript", "Tailwind CSS", "Sanity CMS", "Vercel"],
  image: "/prime.png", // replace with a real screenshot URL
  summary: "A modern online store for Prime Mart & Cosmetics.", // the short version shown beside the preview
  highlights: ["Search, filter and sort products", "Cart that remembers your items", "Pay on delivery", "Catalogue managed in Sanity CMS"],
  preview: "/projects/prime.webp", // the whole live site, 1440px wide
  previewHeight: 5551,
  slides: 5, // products that change on its hero, replayed by hero-slides.tsx
  liveUrl: "https://primemartcosmetics.vercel.app/",
  embeds: true, // can the live site run inside this page?
  githubUrl: "#", // add GitHub repo if available
},
  {
  id: 3,
  title: "Yegna",
  year: "2026",
  category: "Interactive Stories",
  description: "An interactive story app that helps children and adults recognise care vs control, with an Amharic interface and separate modes for ages 7–12 and 13+.",
  tech: ["Flutter", "Netlify"],
  image: "/yegna.png",
  summary: "An interactive story app that helps children and adults recognise care vs control.", // the short version shown beside the preview
  highlights: ["Stories for ages 7–12", "A separate mode for ages 13+", "Interface in Amharic", "Switch language at any time"],
  preview: "/projects/yegna.jpg", // one screen, 1440px wide
  previewHeight: 840,
  liveUrl: "https://dainty-tiramisu-68456e.netlify.app/",
  embeds: true, // can the live site run inside this page?
  githubUrl: "#", // add GitHub repo if available
},
  {
  "id": 4,
  "title": "Acelink Tutoring",
  "year": "2025",
  "category": "Education",
  "description": "An online tutoring platform offering personalized lessons across various subjects, featuring real-time scheduling, secure payments, and responsive design for seamless learning experiences.",
  "tech": ["React", "Tailwind CSS", "Netlify", "Stripe"],
  "image": "/acelink.png", // replace with a real screenshot URL
  summary: "An online tutoring platform with personalized lessons across various subjects.", // the short version shown beside the preview
  highlights: ["Separate sign-up for tutors", "Book lessons in real time", "Pay securely with Stripe", "Get matched with the right tutor"],
  preview: "/projects/acelink.webp", // the whole live site, 1440px wide
  previewHeight: 4458,
  "liveUrl": "https://acelink-tutoring.netlify.app/",
  embeds: true, // can the live site run inside this page?
  "githubUrl": "#" // add GitHub repo if available
},
  {
  id: 5,
  title: "UI and Why",
  year: "2025",
  category: "Design Blog",
  description: "A design blog exploring UI, UX, and the reasoning behind good design decisions, with articles readers can browse and subscribe to.",
  tech: ["Next.js", "Tailwind CSS", "shadcn/ui", "Vercel"],
  image: "/uiux.png", // replace with a real screenshot URL
  summary: "A design blog on UI, UX, and the reasoning behind good design decisions.", // the short version shown beside the preview
  highlights: ["Filter articles by topic", "Switch between light and dark", "Subscribe to the newsletter"],
  preview: "/projects/uiandwhy.webp", // the whole live site, 1440px wide
  previewHeight: 2384,
  liveUrl: "https://uiandwhy.vercel.app/",
  embeds: true, // can the live site run inside this page?
  githubUrl: "#", // add GitHub repo if available
},
  {
  id: 6,
  title: "Kuriftu Inspect",
  year: "2025",
  category: "Property Management",
  description: "A comprehensive digital platform for managing property inspections across all Kuriftu Resorts, featuring customizable checklists, real-time analytics, and a mobile app for on-the-go inspections.",
  tech: ["Next.js", "Nest.js", "Tailwind CSS", "Vercel", "TypeScript"],
  image: "/kuriftu.png", // replace with a real screenshot URL
  summary: "A digital platform for managing property inspections across all Kuriftu Resorts.", // the short version shown beside the preview
  highlights: ["Build custom inspection checklists", "Track issues across every resort", "Follow results in real time", "Inspect on the go with a mobile app"],
  preview: "/projects/kuriftu.webp", // the whole live site, 1440px wide
  previewHeight: 4271,
  liveUrl: "https://kuriftuu.vercel.app/",
  embeds: true, // can the live site run inside this page?
  githubUrl: "#", // add GitHub repo if available
},
  {
  "id": 7,
  "title": "Fenet Girma's Portfolio",
  "year": "2025",
  "category": "Portfolio",
  "description": "My personal portfolio website showcasing frontend projects, UI/UX experiments, and web development skills with interactive components and smooth animations.",
  "tech": ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
  "image": "/portfolios.png", // replace with a real screenshot URL
  summary: "My personal portfolio of frontend projects and UI/UX experiments.", // the short version shown beside the preview
  highlights: ["Try real websites inside the page", "Previews that scroll by themselves", "Open the resume in one click"],
  preview: "/projects/portfolio.webp", // the whole live site, 1440px wide
  previewHeight: 4200,
  "liveUrl": "https://your-portfolio-url.com/",
  embeds: false, // can the live site run inside this page?
  "githubUrl": "#" // add GitHub repo if available
},
  {
  id: 8,
  title: "Aravē Spa",
  year: "2025",
  category: "Wellness & Beauty",
  description: "A luxurious spa experience offering a range of treatments including massages, facials, and exclusive wellness packages, designed to rejuvenate both body and mind.",
  tech: ["Next.js", "Tailwind CSS", "Vercel"],
  image: "/Arave.png", // replace with a real screenshot URL
  summary: "A luxurious spa experience designed to rejuvenate both body and mind.", // the short version shown beside the preview
  highlights: ["Explore massages and facials", "Compare spa packages and prices", "Pick a treatment, date and time", "Look around in the photo gallery"],
  preview: "/projects/arave.webp", // the whole live site, 1440px wide
  previewHeight: 8119,
  liveUrl: "https://arav-spa.vercel.app/",
  embeds: true, // can the live site run inside this page?
  githubUrl: "#", // add GitHub repo if available
},
]

export default function ProjectCarousel() {
  const [offset, setOffset] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [hoveredProject, setHoveredProject] = useState<number | null>(null)

  const offsetRef = useRef(0)
  const targetOffsetRef = useRef(0)
  const velocityRef = useRef(0)
  const isDraggingRef = useRef(false)
  const dragStartXRef = useRef(0)
  const dragStartOffsetRef = useRef(0)
  const lastPositionRef = useRef(0)
  const lastTimeRef = useRef(0)
  const animationRef = useRef<number>()
  const containerRef = useRef<HTMLDivElement>(null)
  const hasDraggedRef = useRef(false)
  const dragStartYRef = useRef(0)

  const CARD_SPACING = 440

  useEffect(() => {
    let lastTime = performance.now()

    const animate = (currentTime: number) => {
      const deltaSeconds = Math.min((currentTime - lastTime) / 1000, 0.1)
      lastTime = currentTime

      if (!isDraggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.05) {
          targetOffsetRef.current += velocityRef.current * deltaSeconds * 60
          velocityRef.current *= Math.pow(0.92, deltaSeconds * 60)
        } else if (hoveredProject === null) {
          targetOffsetRef.current += 0.2 * deltaSeconds * 60
        }
      }

      // Smooth exponential rate-independent lerp
      const lerpFactor = 1 - Math.exp(-12 * deltaSeconds)
      offsetRef.current += (targetOffsetRef.current - offsetRef.current) * lerpFactor

      setOffset(offsetRef.current)

      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [hoveredProject])

  const handlePrev = useCallback(() => {
    targetOffsetRef.current -= CARD_SPACING
    velocityRef.current = 0
  }, [CARD_SPACING])

  const handleNext = useCallback(() => {
    targetOffsetRef.current += CARD_SPACING
    velocityRef.current = 0
  }, [CARD_SPACING])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    isDraggingRef.current = true
    setIsDragging(true)
    hasDraggedRef.current = false
    dragStartXRef.current = e.clientX
    dragStartYRef.current = e.clientY
    dragStartOffsetRef.current = targetOffsetRef.current
    lastPositionRef.current = e.clientX
    lastTimeRef.current = performance.now()
    velocityRef.current = 0
  }, [])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDraggingRef.current) return

    const now = performance.now()
    const deltaTime = Math.max((now - lastTimeRef.current) / 1000, 0.001)
    const diff = e.clientX - dragStartXRef.current
    const diffY = Math.abs(e.clientY - dragStartYRef.current)

    if (Math.abs(diff) > 18 || diffY > 18) {
      hasDraggedRef.current = true
    }

    targetOffsetRef.current = dragStartOffsetRef.current - diff * 1.1

    const stepDiff = e.clientX - lastPositionRef.current
    velocityRef.current = -stepDiff / (deltaTime * 60)

    lastPositionRef.current = e.clientX
    lastTimeRef.current = now
  }, [])

  const handleMouseUp = useCallback((e: React.MouseEvent) => {
    if (!isDraggingRef.current) return
    const deltaX = Math.abs(e.clientX - dragStartXRef.current)
    const deltaY = Math.abs(e.clientY - dragStartYRef.current)
    if (deltaX > 18 || deltaY > 18) {
      hasDraggedRef.current = true
    }
    isDraggingRef.current = false
    setIsDragging(false)
  }, [])

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    isDraggingRef.current = true
    setIsDragging(true)
    hasDraggedRef.current = false
    dragStartXRef.current = e.touches[0].clientX
    dragStartYRef.current = e.touches[0].clientY
    dragStartOffsetRef.current = targetOffsetRef.current
    lastPositionRef.current = e.touches[0].clientX
    lastTimeRef.current = performance.now()
    velocityRef.current = 0
  }, [])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDraggingRef.current) return

    const now = performance.now()
    const deltaTime = Math.max((now - lastTimeRef.current) / 1000, 0.001)
    const diff = e.touches[0].clientX - dragStartXRef.current
    const diffY = Math.abs(e.touches[0].clientY - dragStartYRef.current)

    if (Math.abs(diff) > 18 || diffY > 18) {
      hasDraggedRef.current = true
    }

    targetOffsetRef.current = dragStartOffsetRef.current - diff * 1.1

    const stepDiff = e.touches[0].clientX - lastPositionRef.current
    velocityRef.current = -stepDiff / (deltaTime * 60)

    lastPositionRef.current = e.touches[0].clientX
    lastTimeRef.current = now
  }, [])

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (!isDraggingRef.current) return
    if (e.changedTouches && e.changedTouches.length > 0) {
      const deltaX = Math.abs(e.changedTouches[0].clientX - dragStartXRef.current)
      const deltaY = Math.abs(e.changedTouches[0].clientY - dragStartYRef.current)
      if (deltaX > 18 || deltaY > 18) {
        hasDraggedRef.current = true
      }
    }
    isDraggingRef.current = false
    setIsDragging(false)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev()
      if (e.key === "ArrowRight") handleNext()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [handlePrev, handleNext])

  return (
    <section
      id="projects"
      className="relative h-screen w-full overflow-hidden bg-background scroll-mt-24 select-none"
    >
      <div className="absolute top-6 left-6 sm:top-8 sm:left-8 z-30">
        <h2 className="font-mono text-xs sm:text-sm font-light uppercase tracking-tighter text-gray-900">— SELECTED PROJECTS</h2>
      </div>

      <div className="absolute top-14 sm:top-8 left-0 right-0 z-20 pointer-events-none px-4 text-center">
        <div className="flex flex-col items-center">
          <span className="text-primary/50 text-[10px] sm:text-xs font-mono tracking-[0.2em] sm:tracking-[0.3em] uppercase">Drag to Scroll • Click Card to Open</span>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4 sm:gap-6">
        <button
          onClick={handlePrev}
          className="p-2.5 sm:p-3 rounded-full border border-gray-800 text-gray-800 hover:bg-black hover:text-white transition-all duration-300 backdrop-blur-md cursor-pointer"
          aria-label="Previous Project"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        <span className="font-mono text-[10px] sm:text-xs text-gray-600 uppercase tracking-widest min-w-[50px] sm:min-w-[60px] text-center">
          {((Math.abs(Math.round(offset / CARD_SPACING)) % projects.length) + 1).toString().padStart(2, "0")} / {projects.length.toString().padStart(2, "0")}
        </span>

        <button
          onClick={handleNext}
          className="p-2.5 sm:p-3 rounded-full border border-gray-800 bg-primary text-white hover:bg-black transition-all duration-300 backdrop-blur-md cursor-pointer"
          aria-label="Next Project"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      <div
        ref={containerRef}
        className="absolute inset-0 flex items-center justify-center scale-[0.55] sm:scale-[0.72] md:scale-[0.85]"
        style={{
          perspective: "2000px",
          perspectiveOrigin: "50% 50%",
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{
            transformStyle: "preserve-3d",
            cursor: isDragging ? "grabbing" : "grab",
            willChange: "transform",
          }}
        >
          {projects.map((project, index) => {
            const cardWidth = 400
            const gap = 40
            const spacing = cardWidth + gap

            const position = index * spacing - offset
            const totalWidth = projects.length * spacing
            const wrappedPosition = ((position % totalWidth) + totalWidth) % totalWidth
            const adjustedPosition = wrappedPosition > totalWidth / 2 ? wrappedPosition - totalWidth : wrappedPosition

            const radius = ((projects.length * spacing) / (2 * Math.PI)) * 2.941183348338226
            const maxAngle = Math.PI / 3.5
            const normalizedPosition = adjustedPosition / spacing
            const angle = normalizedPosition * (maxAngle / 3)

            const translateX = Math.sin(angle) * radius
            const translateZ = -(radius - Math.cos(angle) * radius)
            const rotateY = angle * (180 / Math.PI)

            const distanceFromCenter = Math.abs(adjustedPosition)
            const opacity = Math.max(0.15, Math.min(1, 1 - Math.pow(distanceFromCenter / 2500, 1.5)))
            const isCenter = distanceFromCenter < 300

            const scale = Math.max(0.85, 1 - distanceFromCenter / 5000)

            return (
              <div
                key={project.id}
                className="absolute"
                style={{
                  transform: `
                    translateX(${translateX}px) 
                    translateZ(${translateZ}px) 
                    rotateY(${rotateY}deg)
                    scale(${scale})
                  `,
                  opacity,
                  zIndex: Math.round(1000 + translateZ / 5),
                  transformStyle: "preserve-3d",
                  willChange: "transform, opacity",
                }}
              >
                <div
                  className="block relative w-[340px] sm:w-[420px] md:w-[480px] h-[520px] sm:h-[580px] md:h-[640px] group cursor-pointer"
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                  onClick={(e) => {
                    if (!hasDraggedRef.current && project.liveUrl && project.liveUrl !== "#") {
                      window.open(project.liveUrl, "_blank", "noopener,noreferrer")
                    }
                  }}
                >
                  <div
                    className={`relative w-full h-full rounded-3xl overflow-hidden bg-background backdrop-blur-md shadow-[0_25px_80px_rgba(0,0,0,0.4)] border transition-all duration-300 ${
                      hoveredProject === project.id
                        ? "border-white/40 shadow-[0_35px_100px_rgba(255,255,255,0.2)]"
                        : "border-white/10"
                    }`}
                  >
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-[200px] sm:h-[230px] md:h-[260px] object-cover transition-all duration-500 ease-out group-hover:scale-105"
                      style={{
                        transform: hoveredProject === project.id ? "scale(1.05)" : "scale(1)",
                      }}
                      draggable={false}
                    />

                    <div className="absolute top-4 left-4 sm:top-6 sm:left-6">
                      <span className="inline-flex items-center px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full text-[9px] sm:text-[10px] font-medium tracking-wider uppercase bg-primary/10 backdrop-blur-md border border-white/20 text-white">
                        {project.category}
                      </span>
                    </div>

                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 md:p-8 text-primary">
                      <div className="flex flex-col gap-3 sm:gap-4">
                        <div className="flex items-start justify-between gap-3 sm:gap-4">
                          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight leading-tight group-hover:text-primary transition-colors">{project.title}</h3>
                          <span className="text-xs sm:text-sm font-light text-primary/50 mt-1">{project.year}</span>
                        </div>

                        <p className="text-xs sm:text-sm font-light leading-relaxed text-primary/70 line-clamp-2">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[9px] sm:text-[10px] font-medium tracking-wide bg-primary/5 border border-white/10 text-primary/80"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-2.5 sm:gap-3 mt-1 sm:mt-2">
                          <button
                            type="button"
                            className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-[11px] sm:text-xs font-medium tracking-wide bg-primary text-white group-hover:bg-black transition-colors duration-200 cursor-pointer"
                            onClick={(e) => {
                              e.stopPropagation()
                              if (!hasDraggedRef.current && project.liveUrl && project.liveUrl !== "#") {
                                window.open(project.liveUrl, "_blank", "noopener,noreferrer")
                              }
                            }}
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            View Live
                          </button>
                          {project.githubUrl && project.githubUrl !== "#" && (
                            <button
                              type="button"
                              className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-[11px] sm:text-xs font-medium tracking-wide bg-primary/10 backdrop-blur-sm border border-white/20 text-primary hover:bg-primary/20 transition-colors duration-200 cursor-pointer"
                              onClick={(e) => {
                                e.stopPropagation()
                                if (!hasDraggedRef.current) {
                                  window.open(project.githubUrl, "_blank", "noopener,noreferrer")
                                }
                              }}
                            >
                              <Github className="w-3.5 h-3.5" />
                              Source
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
