'use client'
import { useEffect } from 'react'
import { Play, Clock3, Eye, ExternalLink, X } from 'lucide-react'
import type { VideoNewsItem } from '@/lib/videos'
import { ytThumb, ytWatch, ytEmbed } from '@/lib/videos'

export function PlayBadge({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <span className="pointer-events-none absolute inset-0 grid place-items-center">
      <span className={`rounded-full bg-ink/55 backdrop-blur-sm ring-2 ring-white/70 transition-transform duration-300 group-hover:scale-110 ${size === 'lg' ? 'grid h-16 w-16 place-items-center md:h-20 md:w-20' : 'grid h-12 w-12 place-items-center'}`}>
        <Play size={size === 'lg' ? 30 : 22} fill="currentColor" className="ml-0.5 text-white"/>
      </span>
      <span className="absolute inset-0 animate-ping rounded-full bg-white/20 opacity-0 transition-opacity group-hover:opacity-100"/>
    </span>
  )
}

export function VideoCard({ item, onPlay, featured = false }: { item: VideoNewsItem; onPlay: () => void; featured?: boolean }) {
  if (featured) {
    return (
      <div className="group grid w-full overflow-hidden border border-line bg-white text-left shadow-[0_14px_34px_rgba(23,32,29,.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10 lg:grid-cols-[1.3fr_1fr]">
        <button onClick={onPlay} aria-label={`ভিডিওটি দেখুন: ${item.title}`} className="relative block h-full w-full cursor-pointer overflow-hidden">
          <span className="block aspect-video w-full overflow-hidden lg:aspect-auto lg:h-full">
            <img src={ytThumb(item.youtubeId)} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"/>
          </span>
          <span className="pointer-events-none absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-red px-3.5 py-1.5 text-[11px] font-bold text-white shadow-lg shadow-red/30">
            <Play size={11} fill="currentColor"/> সদ্য প্রকাশিত
          </span>
          <span className="pointer-events-none absolute bottom-3 right-3 rounded bg-ink/70 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">{item.duration}</span>
          <PlayBadge size="lg"/>
        </button>
        <div className="flex flex-col justify-center p-6 md:p-9">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-bold text-primary">{item.category}</span>
          <h3 className="mt-3 text-xl font-bold leading-snug transition-colors group-hover:text-primary md:text-[26px] md:leading-snug">{item.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-subtle">{item.description}</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-subtle">
            <span className="flex items-center gap-1.5"><Clock3 size={13} className="text-accent"/>{item.duration}</span>
            <span className="flex items-center gap-1.5"><Eye size={14} className="text-accent"/>{item.views}</span>
            <span>প্রকাশ: {item.publishedAt}</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={onPlay} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-[12.5px] font-bold text-white transition-colors hover:bg-deep">
              <Play size={13} fill="currentColor"/> ভিডিওটি দেখুন
            </button>
            <a
              href={ytWatch(item.youtubeId)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-[12.5px] font-bold text-ink transition-colors hover:border-primary hover:text-primary"
            >
              <ExternalLink size={13}/> ইউটিউবে খুলুন
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <button
      onClick={onPlay}
      aria-label={`ভিডিওটি দেখুন: ${item.title}`}
      className="group flex h-full w-full cursor-pointer flex-col border border-line bg-white text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative aspect-video shrink-0 overflow-hidden">
        <img src={ytThumb(item.youtubeId)} alt={item.title} loading="lazy" referrerPolicy="no-referrer" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"/>
        <span className="inline-flex items-center gap-1 bg-red px-2.5 py-1 text-[10.5px] font-bold text-white">
          <Play size={9} fill="currentColor"/> {item.category}
        </span>
        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded bg-ink/70 px-1.5 py-0.5 text-[10.5px] font-semibold text-white backdrop-blur-sm">
          <Clock3 size={10}/> {item.duration}
        </span>
        <PlayBadge/>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 text-[17px] font-bold leading-snug transition-colors group-hover:text-primary">{item.title}</h3>
        <div className="mt-auto flex flex-wrap items-center gap-x-3.5 gap-y-1 pt-3 text-[11.5px] font-medium text-subtle">
          <span className="flex items-center gap-1"><Eye size={12} className="text-accent"/>{item.views}</span>
          <span>{item.publishedAt}</span>
        </div>
      </div>
    </button>
  )
}

export function VideoLightbox({ item, onClose }: { item: VideoNewsItem | null; onClose: () => void }) {
  useEffect(() => {
    if (!item) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div className="w-full max-w-4xl" onClick={e => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-3 text-white">
          <h3 className="line-clamp-1 text-sm font-bold md:text-base">{item.title}</h3>
          <button onClick={onClose} aria-label="বন্ধ করুন" className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 transition-colors hover:bg-red">
            <X size={18}/>
          </button>
        </div>
        <div className="relative overflow-hidden bg-black shadow-2xl" style={{ aspectRatio: '16/9' }}>
          <iframe
            src={ytEmbed(item.youtubeId)}
            title={item.title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-white/70">
            <span className="font-bold text-accent">{item.category}</span>
            {' · '}{item.publishedAt} · {item.views}
          </span>
          <a href={ytWatch(item.youtubeId)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-4 py-1.5 text-xs font-bold text-white transition-colors hover:border-accent hover:bg-accent hover:text-ink">
            <ExternalLink size={12}/> ইউটিউবে দেখুন
          </a>
        </div>
      </div>
    </div>
  )
}