"use client"

import { useState } from "react"
import { LoadingScreen } from "@/components/loading-screen"
import { PortfolioHero } from "@/components/portfolio-hero"
import { AboutSection } from "@/components/about"
import ProjectSheets from "@/components/project-sheets"
import ContactHero from "@/components/contact"
import { SleepyTab } from "@/components/sleepy-tab"
import Testimonial from "@/components/testimonial"

export default function Home() {
  const [revealed, setRevealed] = useState(false)

  return (
    <>
      <SleepyTab />
      <LoadingScreen onReveal={() => setRevealed(true)} />
      <main>
        {/* A new key replays the hero's entrance as the loading screen lifts. */}
        <PortfolioHero key={revealed ? "revealed" : "waiting"} />
        <AboutSection />
        {/* <HowIDoIt /> */}
        <ProjectSheets />

        <Testimonial />

        <ContactHero />
      </main>
    </>
  )
}
