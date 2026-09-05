'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Video, ArrowUpRight, ChevronLeft, ChevronRight, MonitorPlay, Play } from 'lucide-react'
import type { VideoNewsItem } from '@/lib/videos'
import { ITEMS, VIDEO_CHANNEL_URL, ytThumb } from '@/lib/videos'
import { VideoCard, VideoLightbox } from '@/components/site/video-card'

const SLIDER_COUNT = 3
const AUTOPLAY_MS = 7000

export function VideoNewsSection() {
  const [active, setActive] = useState<VideoNewsItem | null>(null)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef<number | null>(null)

  const slides = ITEMS.slice(0, SLIDER_COUNT)
  const count = slides.length

  const goTo = useCallback((i: number) => setIndex(((i % count) + count) % count), [count])
  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  // Autoplay (reduced-motion aware)
  useEffect(() => {
    if (paused || count < 2) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setIndex(i => (i + 1) % count), AUTOPLAY_MS)
    return () => clearInterval(t)
  }, [paused, count])

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  // Touch swipe
  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current == null) return
    const delta = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(delta) > 48) (delta < 0 ? next : prev)()
    touchX.current = null
  }

  return (
    <section className="mx-auto w-full max-w-[1160px] px-5 py-14">
      {/* ── Section header ── */}
      <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
        <div>
          <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[1.4px] text-primary">
            <Video size={13}/> ভিডিও নিউজ
          </span>
          <h2 className="mt-1.5 text-[28px] font-bold leading-tight tracking-tight md:text-[34px]">
            দুর্নীতির ভিডিও অনুসন্ধান
          </h2>
          <p className="mt-1.5 max-w-md text-sm leading-relaxed text-subtle">নথি, তথ্য ও মাঠের চিত্র — প্রামাণ্য ভিডিও প্রতিবেদন একসঙ্গে।</p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={VIDEO_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-red/30 bg-white px-3.5 py-2 text-[12px] font-bold text-red transition-all hover:border-red hover:bg-red hover:text-white"
          >
            <MonitorPlay size={14}/> ইউটিউব চ্যানেল
          </a>
          <Link href="/videos" className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-[12px] font-bold text-white transition-colors hover:bg-deep">
            সব ভিডিও <ArrowUpRight size={13}/>
          </Link>
        </div>
      </div>

      {/* ── Professional slider ── */}
      <div
        className="group/slider relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Slides */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {slides.map(v => (
              <div key={v.id} className="flex w-full shrink-0 justify-center">
                <VideoCard item={v} onPlay={() => setActive(v)} featured/>
              </div>
            ))}
          </div>

          {/* Arrows */}
          {count > 1 && (
            <>
              <button
                onClick={prev}
                aria-label="আগের ভিডিও"
                className="absolute left-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-primary text-white shadow-lg shadow-primary/30 ring-2 ring-white/70 backdrop-blur transition-all hover:bg-deep sm:h-11 sm:w-11"
              >
                <ChevronLeft size={20}/>
              </button>
              <button
                onClick={next}
                aria-label="পরের ভিডিও"
                className="absolute right-3 top-1/2 z-10 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-primary text-white shadow-lg shadow-primary/30 ring-2 ring-white/70 backdrop-blur transition-all hover:bg-deep sm:h-11 sm:w-11"
              >
                <ChevronRight size={20}/>
              </button>
            </>
          )}
        </div>

        {/* Thumbnail pips */}
        {count > 1 && (
          <div className="mt-4 grid gap-2.5 sm:grid-cols-3" role="tablist" aria-label="ভিডিও পিপ">
            {slides.map((v, i) => (
              <button
                key={v.id}
                onClick={() => goTo(i)}
                role="tab"
                aria-selected={i === index}
                className={`group pip relative overflow-hidden rounded-lg border text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${i === index ? 'border-primary ring-2 ring-primary/30' : 'border-line opacity-70 hover:opacity-100'}`}
              >
                <span className="block aspect-video">
                  <img src={ytThumb(v.youtubeId)} alt={v.title} loading="lazy" referrerPolicy="no-referrer" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"/>
                </span>
                <span className="absolute inset-y-0 right-0 flex w-[42%] items-center bg-gradient-to-l from-ink/90 via-ink/60 to-transparent px-2.5">
                  <span className="line-clamp-2 text-[10.5px] font-bold leading-snug text-white">{v.title}</span>
                </span>
                <span className={`absolute left-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-red text-white shadow ${i === index ? 'opacity-100' : 'opacity-0 transition-opacity'}`}>
                  <Play size={11} fill="currentColor" className="ml-0.5"/>
                </span>
                {i === index && (
                  <span className="absolute bottom-0 left-0 h-1 rounded-b-lg bg-accent"/>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      <VideoLightbox item={active} onClose={() => setActive(null)}/>
    </section>
  )
}