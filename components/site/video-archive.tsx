'use client'
import { useState } from 'react'
import { Video, Play, Clock3, Eye, ExternalLink, ArrowUpRight, Film, Clapperboard } from 'lucide-react'
import type { VideoNewsItem } from '@/lib/videos'
import { ITEMS, VIDEO_CHANNEL_URL } from '@/lib/videos'
import { VideoCard, VideoLightbox } from '@/components/site/video-card'
import { ytEmbed, ytWatch } from '@/lib/videos'

const CATS = ['সব', ...Array.from(new Set(ITEMS.map(v => v.category)))]

export function VideoArchive() {
  const [cat, setCat] = useState('সব')
  const [active, setActive] = useState<VideoNewsItem | null>(null)
  const visible = cat === 'সব' ? ITEMS : ITEMS.filter(v => v.category === cat)
  const [featured, ...rest] = visible

  return (
    <main className="bg-gradient-to-b from-[#eef3ee] to-paper">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 opacity-[0.55]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(15,94,61,0.12) 1px, transparent 0)', backgroundSize: '26px 26px' }}/>
        <div className="relative mx-auto w-full max-w-[1160px] px-5 pb-12 pt-16">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[1.4px] text-primary">
            <Video size={14}/> ভিডিও আর্কাইভ
          </span>
          <h1 className="mt-3 text-[clamp(36px,5vw,54px)] font-extrabold leading-tight tracking-tight">দুর্নীতির সব ভিডিও এক জায়গায়</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-subtle">নথি, তথ্য ও মাঠের ছবি — ভিডিও প্রতিবেদনে ধরা হয় এমন সব ঘটনা যেগুলো পড়ে ও দেখে দুইভাবেই বুঝতে চান দর্শক। এখানে আমাদের সব ভিডিও প্রতিবেদন একসঙ্গে সাজানো।</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={VIDEO_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-deep"
            >
              <Play size={14} fill="currentColor"/> ইউটিউব চ্যানেলে যান <ArrowUpRight size={14}/>
            </a>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[12px] font-bold text-ink shadow-sm border border-line">আরও ভিডিও যোগ হচ্ছে…</span>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1160px] px-5 py-10 md:py-14">
        {/* ── Filter chips ── */}
        <div className="mb-8 flex flex-wrap items-center gap-2" role="tablist" aria-label="ভিডিও ফিল্টার">
          {CATS.map(c => (
            <button
              key={c}
              onClick={() => { setCat(c); setActive(null) }}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[12.5px] font-bold transition-all ${
                cat === c
                  ? 'bg-primary text-white shadow-md shadow-primary/25'
                  : 'border border-line bg-white text-subtle hover:border-primary/40 hover:text-primary'
              }`}
            >
              {c === 'সব' ? <Film size={13}/> : <Clapperboard size={13}/>}
              {c}
              <span className={`rounded-full px-1.5 py-0.5 text-[10.5px] ${cat === c ? 'bg-white/20' : 'bg-chip'}`}>
                {c === 'সব' ? ITEMS.length : ITEMS.filter(v => v.category === c).length}
              </span>
            </button>
          ))}
        </div>

        {/* ── Featured embed ── */}
        {featured && (
          <div className="mb-10 grid gap-0 border border-line bg-white shadow-[0_14px_34px_rgba(23,32,29,.07)] lg:grid-cols-[1.45fr_1fr]">
            <div className="relative aspect-video overflow-hidden bg-black">
              <iframe
                src={ytEmbed(featured.youtubeId, false)}
                title={featured.title}
                className="absolute inset-0 h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="flex flex-col justify-center gap-3 p-6 md:p-8">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-[11px] font-bold text-amber-800">
                <Play size={10} fill="currentColor"/> ফিচারড ভিডিও
              </span>
              <h2 className="text-xl font-bold leading-snug md:text-[26px] md:leading-snug">{featured.title}</h2>
              <p className="text-sm leading-relaxed text-subtle">{featured.description}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-subtle">
                <span className="inline-flex items-center gap-1.5"><Clock3 size={13} className="text-accent"/>{featured.duration}</span>
                <span className="inline-flex items-center gap-1.5"><Eye size={14} className="text-accent"/>{featured.views}</span>
                <span>প্রকাশ: {featured.publishedAt}</span>
              </div>
              <div className="mt-1 flex flex-wrap gap-3">
                <button onClick={() => setActive(featured)} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-[12.5px] font-bold text-white transition-colors hover:bg-deep">
                  <Play size={13} fill="currentColor"/> বড় করে দেখুন
                </button>
                <a href={ytWatch(featured.youtubeId)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-[12.5px] font-bold text-ink transition-colors hover:border-primary hover:text-primary">
                  <ExternalLink size={13}/> ইউটিউবে খুলুন
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ── Grid ── */}
        {rest.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map(v => <VideoCard key={v.id} item={v} onPlay={() => setActive(v)}/>)}
          </div>
        ) : (
          <p className="border border-dashed border-line bg-white/60 px-6 py-10 text-center text-sm text-subtle">এই বিষয়ে এই মুহূর্তে আর কোনো ভিডিও নেই।</p>
        )}
      </section>

      <VideoLightbox item={active} onClose={() => setActive(null)}/>
    </main>
  )
}