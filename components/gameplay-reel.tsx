'use client'

import Image from 'next/image'
import { Pause, Play } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { CopyButton } from '@/components/copy-button'
import { useHashSelect } from '@/components/use-hash-select'
import { useTabs } from '@/components/use-tabs'
import { phoneClipSrc, type Clip } from '@/lib/site-content'

/**
 * Captured gameplay as a reel: each muted clip plays through, the active tab fills as it goes,
 * then the next clip starts. Clips start on their own only when the reader has not asked for
 * reduced motion, and only while the reel is on screen.
 */
export function GameplayReel({ clips }: { clips: Clip[] }) {
  const { index, setIndex, tabProps } = useTabs(clips.length, 'horizontal')
  const clip = clips[index]
  const videoRef = useRef<HTMLVideoElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLSpanElement>(null)
  const [playing, setPlaying] = useState(false)
  const [visible, setVisible] = useState(false)
  const [allowAuto, setAllowAuto] = useState(false)

  // A Pause from the reader holds until they press Play or pick a clip; scrolling away and back
  // doesn't override it.
  const userPaused = useRef(false)

  // A fighter's dossier, or a shared link, opens a clip with #clip-<id>. Asking for a clip counts
  // as picking it, so a clip the reader had paused plays again.
  const clipIds = useMemo(() => clips.map((c) => c.id), [clips])
  useHashSelect(
    'clip-',
    clipIds,
    (i) => {
      userPaused.current = false
      if (i !== index) setIndex(i)
      else if (allowAuto) videoRef.current?.play().catch(() => {})
    },
    wrapRef,
  )

  useEffect(() => {
    setAllowAuto(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const el = wrapRef.current
    if (!el) return
    // isIntersecting turns true at the first visible pixel (the observer reports that change too), so
    // test the ratio: the reel counts as on screen once about a third of it shows.
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.35),
      { threshold: [0, 0.35] },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // A new clip starts from a clean slate. The old <video> is detached before its pause event
  // fires, so that event never reaches React; reset the play state here instead.
  useEffect(() => {
    userPaused.current = false
    setPlaying(false)
  }, [clip.id])

  // `playing` follows the video's own play and pause events (see the <video> below), so it stays
  // right when the browser, a media key or picture-in-picture pauses it.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (!visible) video.pause()
    else if (allowAuto && !userPaused.current) video.play().catch(() => {})
  }, [visible, allowAuto, clip.id])

  // The active tab's bar tracks playback. Written straight to the DOM each frame, not through state.
  useEffect(() => {
    const video = videoRef.current
    const fill = fillRef.current
    if (!video || !fill) return
    const draw = () => {
      const progress = video.duration ? video.currentTime / video.duration : 0
      fill.style.transform = `scaleX(${progress})`
    }
    draw()
    if (!playing) return
    let frame = requestAnimationFrame(function tick() {
      draw()
      frame = requestAnimationFrame(tick)
    })
    return () => cancelAnimationFrame(frame)
  }, [playing, clip.id])

  function onEnded() {
    const video = videoRef.current
    // Someone working the tabs or the play button keeps their clip; it simply starts over.
    // Reduced motion also loops in place rather than switching clips unasked.
    if (!allowAuto || wrapRef.current?.contains(document.activeElement)) {
      if (video) {
        video.currentTime = 0
        video.play().catch(() => {})
      }
      return
    }
    setIndex((i) => (i + 1) % clips.length)
  }

  function toggle() {
    const video = videoRef.current
    if (!video) return
    userPaused.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    // On short desktop screens (a 1366x768 laptop) the width follows the height, so a clip and its
    // caption bar, with the play button, fit on screen together. Taller screens hit the container first.
    <div ref={wrapRef} className="overflow-hidden rounded-2xl ring-1 ring-line lg:max-w-[calc((100svh_-_12rem)*16/9)]">
      <div id="clip-panel" role="tabpanel" aria-labelledby={`clip-tab-${clip.id}`}>
        {/* The footage is left clear: the build's own HUD and title cards run to the frame's edges. */}
        <div className="relative aspect-video bg-ink-2">
          {/* The poster is a lazy, optimized image under the video (a poster attribute loads at full size on page load). */}
          <Image key={`poster-${clip.id}`} src={clip.poster} alt="" fill sizes="(min-width: 1152px) 1152px, 100vw" className="object-cover" />
          {/* Once the reel is on screen, fetch the next clip's poster so the hand-off never shows an empty frame. */}
          {visible && (
            <Image
              key={`next-poster-${clips[(index + 1) % clips.length].id}`}
              src={clips[(index + 1) % clips.length].poster}
              alt=""
              fill
              sizes="(min-width: 1152px) 1152px, 100vw"
              loading="eager"
              className="invisible"
            />
          )}
          <video
            key={clip.id}
            ref={videoRef}
            muted
            playsInline
            preload="none"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={onEnded}
            aria-label={`${clip.label}: ${clip.detail}`}
            className="relative size-full object-cover"
          >
            {/* Phones take the 480p copy, about a third of the size; the first matching source wins. */}
            <source src={phoneClipSrc(clip.src)} media="(max-width: 767px)" type="video/mp4" />
            <source src={clip.src} type="video/mp4" />
          </video>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-line bg-ink-2 px-4 py-4 sm:px-6 sm:py-5">
          <div className="min-w-0">
            {/* On phones the section intro just above already says this, and the label would wrap beside the buttons. */}
            <p className="type-label hidden text-ember sm:block">Captured from the build</p>
            <p className="font-display sm:mt-1.5 text-xl text-white sm:text-2xl">{clip.label}</p>
            <p className="mt-1 text-sm leading-relaxed text-mist">{clip.detail}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {/* A #clip-<id> link opens the reel on this clip, so it can be shared. */}
            <CopyButton
              compact
              text={() => `${window.location.origin}${window.location.pathname}#clip-${clip.id}`}
              label="Copy link to this clip"
              doneLabel="Link to this clip copied"
              failedLabel={`Copy failed. The link is this page’s address followed by #clip-${clip.id}.`}
            />
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? 'Pause clip' : 'Play clip'}
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-bone text-ink transition-transform duration-200 hover:scale-105"
            >
              {playing ? <Pause className="size-5" /> : <Play className="size-5 translate-x-px" />}
            </button>
          </div>
        </div>
      </div>
      <div role="tablist" aria-label="Gameplay clips" className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
        {clips.map((c, i) => (
          <button
            key={c.id}
            {...tabProps(i)}
            id={`clip-tab-${c.id}`}
            aria-controls="clip-panel"
            className={cn(
              'relative px-4 py-4 text-left transition-colors duration-200',
              i === index ? 'bg-ink-3 text-white' : 'bg-ink text-mist hover:bg-ink-2 hover:text-white',
            )}
          >
            <span className="font-mono text-xs text-gold">{String(i + 1).padStart(2, '0')}</span>
            <span className="mt-1 block text-sm font-medium">{c.label}</span>
            {i === index && (
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-ember/30">
                <span ref={fillRef} className="block size-full origin-left scale-x-0 bg-ember" />
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
