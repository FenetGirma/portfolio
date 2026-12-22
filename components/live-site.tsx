"use client"

import { X } from "lucide-react"
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react"

// Desktop sites are laid out at this width, then scaled down to fit the frame.
const SITE_WIDTH = 1440
const BAR_HEIGHT = 36
// "load" waits for every last image, so show the site by now even if some are still coming.
const REVEAL_AFTER = 2500

function useRevealed() {
  const [revealed, setRevealed] = useState(false)
  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), REVEAL_AFTER)
    return () => clearTimeout(timer)
  }, [])
  return [revealed, () => setRevealed(true)] as const
}

function Bar({ url, loaded, onClose }: { url: string; loaded: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => closeRef.current?.focus({ preventScroll: true }), [])

  return (
    <div className="flex shrink-0 items-center justify-between gap-4 bg-black pl-4 font-mono text-xs text-white">
      <p className="flex min-w-0 items-center gap-2.5" role="status">
        <span
          aria-hidden="true"
          className={`h-2 w-2 shrink-0 rounded-full ${loaded ? "bg-white" : "border border-white motion-safe:animate-pulse"}`}
        />
        <span className="truncate">{loaded ? new URL(url).host : "Loading the live site…"}</span>
      </p>
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="flex h-full min-h-9 cursor-pointer items-center gap-2 px-4 uppercase tracking-widest hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current max-lg:min-h-12"
      >
        Close <X aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  )
}

function Site({
  url,
  title,
  onLoad,
  className,
  style,
}: {
  url: string
  title: string
  onLoad: () => void
  className?: string
  style?: CSSProperties
}) {
  return (
    <iframe
      src={url}
      title={`${title}, live website`}
      onLoad={onLoad}
      // Lets the site work normally, but not navigate this page away.
      sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
      className={className}
      style={style}
    />
  )
}

/** The real website, running inside the screenshot frame. */
export function LiveInFrame({ url, title, onClose }: { url: string; title: string; onClose: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ width: number; height: number } | null>(null)
  const [loaded, reveal] = useRevealed()

  useLayoutEffect(() => {
    const box = boxRef.current
    if (!box) return
    const measure = () => setSize({ width: box.offsetWidth, height: box.offsetHeight - BAR_HEIGHT })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(box)
    return () => observer.disconnect()
  }, [])

  const scale = size ? size.width / SITE_WIDTH : 1

  return (
    <div ref={boxRef} className="absolute inset-0 overflow-hidden">
      <div style={{ height: BAR_HEIGHT }} className="relative z-10 grid">
        <Bar url={url} loaded={loaded} onClose={onClose} />
      </div>
      {/* One spare pixel of scroll plus overscroll-contain stops the wheel from moving the page behind. */}
      <div
        style={{ top: BAR_HEIGHT }}
        className="absolute inset-x-0 bottom-0 overflow-x-hidden overflow-y-scroll overscroll-contain [scrollbar-width:none]"
      >
        <div className="relative h-[calc(100%+1px)] overflow-hidden">
          {size && (
            <Site
              url={url}
              title={title}
              onLoad={reveal}
              className={`absolute left-0 top-0 origin-top-left bg-white transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
              style={{ width: SITE_WIDTH, height: size.height / scale, transform: `scale(${scale})` }}
            />
          )}
        </div>
      </div>
    </div>
  )
}

/** On small screens the frame is too small to use, so the website opens full screen. */
export function LiveFullScreen({ url, title, onClose }: { url: string; title: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [loaded, reveal] = useRevealed()

  useEffect(() => {
    const dialog = dialogRef.current
    const root = document.documentElement
    const previous = root.style.overflow
    dialog?.showModal()
    root.style.overflow = "hidden"
    return () => {
      root.style.overflow = previous
      dialog?.close()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${title}, live website`}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-white p-0"
    >
      <div className="flex h-full flex-col">
        <Bar url={url} loaded={loaded} onClose={onClose} />
        <Site url={url} title={title} onLoad={reveal} className="w-full flex-1 bg-white" />
      </div>
    </dialog>
  )
}
