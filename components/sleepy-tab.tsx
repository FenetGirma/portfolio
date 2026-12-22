"use client"

import { useEffect } from "react"

/** The browser tab dozes off while the visitor is on another one. */
export function SleepyTab() {
  useEffect(() => {
    const name = document.title
    let timer: ReturnType<typeof setTimeout> | undefined

    const update = () => {
      clearTimeout(timer)
      if (document.hidden) {
        // The name stays, so the tab can still be found.
        document.title = `z z Z ${name}`
      } else {
        document.title = "oh, you're back!"
        timer = setTimeout(() => (document.title = name), 2000)
      }
    }

    document.addEventListener("visibilitychange", update)
    return () => {
      clearTimeout(timer)
      document.removeEventListener("visibilitychange", update)
      document.title = name
    }
  }, [])

  return null
}
