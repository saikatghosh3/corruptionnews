'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Menu, Search, X, Send, FileText, ArrowUpRight, ChevronDown, Globe, AtSign, Rss, Mail, Megaphone } from 'lucide-react'
import { getCategories } from '@/lib/news'

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className={`flex min-w-0 shrink items-center gap-2 ${light ? 'text-white' : 'text-ink'}`}>
      <Image src="/logo/insidelogo.jpeg" alt="CorruptionNewsBD24" width={40} height={40} className="h-10 w-10 shrink-0 rounded object-cover"/>
      <span className="min-w-0 leading-none">
        <span className="block truncate text-[17px] font-extrabold tracking-tight sm:text-[21px]">
          CorruptionNews<span className="text-red">BD24</span>
        </span>
        <span className="mt-1 hidden text-[10px] font-medium tracking-wide text-subtle sm:block">দুর্নীতিবিরোধী অনুসন্ধানী সংবাদমাধ্যম</span>
      </span>
    </Link>
  )
}

const MAIN_NAV_SLUGS = [
  'special-investigation',
  'government-corruption',
  'development-projects',
  'public-service-corruption',
  'law-courts-justice',
  'document-leak',
]

const specialActions = [
  { href: '/send-tip', label: 'দুর্নীতির তথ্য দিন', icon: Send, color: 'from-red-600 to-red-700', hoverBg: 'hover:from-red-700 hover:to-red-800', shadow: 'hover:shadow-red-600/30' },
  { href: '/send-documents', label: 'গোপন নথি পাঠান', icon: FileText, color: 'from-emerald-600 to-teal-700', hoverBg: 'hover:from-emerald-700 hover:to-teal-800', shadow: 'hover:shadow-emerald-600/30' },
  { href: '/public-complaints', label: 'জনঅভিযোগ করুন', icon: Megaphone, color: 'from-amber-500 to-orange-600', hoverBg: 'hover:from-amber-600 hover:to-orange-700', shadow: 'hover:shadow-amber-500/30' },
]

function MoreDropdown({ cats }: { cats: ReturnType<typeof getCategories> }) {
  const [activeSlug, setActiveSlug] = useState<string>(cats[0]?.slug ?? '')
  const active = cats.find(c => c.slug === activeSlug)

  return (
    <div className="group/dropdown relative h-full" onMouseLeave={() => setActiveSlug(cats[0]?.slug ?? '')}>
      <button className="flex h-full items-center gap-1 whitespace-nowrap px-1.5 xl:px-2 text-[11.5px] font-semibold text-white/80 transition-colors hover:text-white">
        আরও <ChevronDown size={11} className="opacity-50 transition-transform duration-200 group-hover/dropdown:rotate-180"/>
      </button>

      <div className="invisible absolute right-0 top-full z-50 w-[680px] translate-y-0 rounded-lg border border-line bg-white opacity-0 shadow-2xl shadow-ink/10 transition-all duration-150 group-hover/dropdown:visible group-hover/dropdown:opacity-100">
        <div className="flex rounded-lg">
          <div className="w-[280px] shrink-0 border-r border-line py-1.5">
            {cats.map(c => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                onMouseEnter={() => setActiveSlug(c.slug)}
                className={`flex items-center justify-between px-5 py-2.5 text-[13px] transition-colors ${
                  activeSlug === c.slug
                    ? 'bg-primary/5 font-bold text-primary'
                    : 'font-medium text-ink hover:bg-primary/5 hover:text-primary'
                }`}
              >
                {c.name}
                {c.subcategories.length > 0 && <ChevronDown size={11} className="-rotate-90 opacity-40"/>}
              </Link>
            ))}
          </div>
          <div className="flex-1 p-4">
            {active && (
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[13px] font-bold text-ink">{active.name}</span>
                  <Link href={`/category/${active.slug}`} className="text-[11px] font-bold text-primary transition-colors hover:text-deep">
                    সব দেখুন <ArrowUpRight size={11} className="inline"/>
                  </Link>
                </div>
                {active.subcategories.length > 0 ? (
                  <div className="grid grid-cols-2 gap-x-4 gap-y-0">
                    {active.subcategories.map(s => (
                      <Link key={s.slug} href={`/category/${active.slug}/${s.slug}`} className="flex items-center gap-2 rounded-md px-3 py-2 text-[12.5px] text-subtle transition-colors hover:bg-primary/5 hover:text-primary">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-primary/30"/>
                        {s.name}
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-[12px] text-subtle">এই বিভাগে এখন সাবক্যাটাগরি নেই।</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileCat, setMobileCat] = useState<string | null>(null)
  const cats = getCategories()
  const mainCats = cats.filter(c => MAIN_NAV_SLUGS.includes(c.slug))
  const moreCats = cats.filter(c => !MAIN_NAV_SLUGS.includes(c.slug))

  return (
    <header className="sticky top-0 z-40">
      {/* ── Upper strip: white bg, black text, logo + action buttons ── */}
      <div className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex w-full max-w-[1160px] items-center justify-between gap-4 px-4 py-3 sm:px-5">
          <Link href="/" className="flex min-w-0 items-center justify-center lg:justify-start" aria-label="CorruptionNewsBD24 - প্রচ্ছদ">
            <img src="/logo/upperlogo2.jpeg" alt="CorruptionNewsBD24" className="h-[clamp(44px,8.5vw,120px)] w-auto max-w-full object-contain"/>
          </Link>
          <div className="hidden items-center gap-2.5 sm:flex">
            {specialActions.map(a => (
              <Link key={a.label} href={a.href} className={`group/btn inline-flex items-center gap-2 rounded-lg bg-gradient-to-r ${a.color} ${a.hoverBg} ${a.shadow} px-4 py-2.5 text-[12px] font-bold text-white shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0`}>
                <span className="grid h-6 w-6 place-items-center rounded-md bg-white/20 transition-colors group-hover/btn:bg-white/30">
                  <a.icon size={13}/>
                </span>
                {a.label}
                <ArrowUpRight size={12} className="ml-0.5 opacity-0 -translate-x-1 transition-all duration-200 group-hover/btn:opacity-100 group-hover/btn:translate-x-0"/>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main nav: green bg, white text ── */}
      <div className="bg-primary">
        <div className="mx-auto flex w-full max-w-[1160px] items-center px-4 sm:px-5">
          {/* Mobile: hamburger */}
          <button className="-ml-1 shrink-0 p-3 text-white lg:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="মেনু">
            {mobileOpen ? <X size={22}/> : <Menu size={22}/>}
          </button>

          {/* Logo — fixed width, never shrinks */}
          <Link href="/" className="flex shrink-0 items-center gap-2 py-3.5">
            <Image src="/logo/insidelogo.jpeg" alt="" width={36} height={36} className="h-9 w-9 shrink-0 rounded object-cover"/>
            <span className="hidden shrink-0 leading-none lg:block">
              <span className="block whitespace-nowrap text-[17px] font-extrabold tracking-tight text-white">
                CorruptionNews<span className="text-red">BD24</span>
              </span>
              <span className="mt-0.5 block whitespace-nowrap text-[9px] font-medium tracking-wide text-white/60">দুর্নীতিবিরোধী অনুসন্ধানী সংবাদমাধ্যম</span>
            </span>
          </Link>

          {/* Spacer between logo and nav */}
          <span className="hidden w-5 shrink-0 border-r border-white/20 lg:block"/>

          {/* Desktop nav — fills remaining space, right-aligned */}
          <nav className="hidden min-w-0 flex-1 items-stretch overflow-visible lg:flex lg:justify-end">
            {mainCats.map(c => (
              <div key={c.slug} className="group/cat relative shrink-0">
                <Link href={`/category/${c.slug}`} className="flex h-full items-center gap-1 whitespace-nowrap px-1.5 xl:px-2 text-[11.5px] font-semibold text-white/80 transition-colors hover:text-white">
                  {c.name}
                  {c.subcategories.length > 0 && <ChevronDown size={9} className="transition-transform duration-200 group-hover/cat:rotate-180 opacity-50"/>}
                </Link>
                {c.subcategories.length > 0 && (
                  <div className="invisible absolute left-0 top-full z-50 w-[440px] translate-y-0 rounded-lg border border-line bg-white opacity-0 shadow-2xl shadow-ink/10 transition-all duration-150 group-hover/cat:visible group-hover/cat:opacity-100">
                    <div className="flex items-center justify-between border-b border-line bg-chip/40 px-5 py-3 rounded-t-lg">
                      <span className="text-[14px] font-bold text-ink">{c.name}</span>
                      <Link href={`/category/${c.slug}`} className="inline-flex items-center gap-1 text-[12px] font-bold text-primary transition-colors hover:text-deep">
                        সব দেখুন <ArrowUpRight size={12}/>
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-0 p-3">
                      {c.subcategories.map(s => (
                        <Link key={s.slug} href={`/category/${c.slug}/${s.slug}`} className="flex items-center gap-2 rounded-md px-3 py-2.5 text-[13px] text-subtle transition-colors hover:bg-primary/5 hover:text-primary">
                          <span className="h-1 w-1 shrink-0 rounded-full bg-primary/30"/>
                          {s.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <MoreDropdown cats={moreCats}/>
          </nav>

          {/* Mobile: search icon on right */}
          <div className="ml-auto shrink-0 lg:hidden">
            <Link href="/search" aria-label="অনুসন্ধান" className="p-2 text-white transition-colors hover:text-accent"><Search size={18}/></Link>
          </div>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <div className="max-h-[calc(100dvh-120px)] overflow-y-auto overscroll-contain border-t border-white/20 bg-primary px-4 pb-8 pt-3 sm:px-5 lg:hidden">
          <div className="mb-4 flex flex-wrap gap-2">
            {specialActions.map(a => (
              <Link key={a.label} onClick={() => setMobileOpen(false)} href={a.href} className={`inline-flex items-center gap-2 rounded-lg bg-gradient-to-r ${a.color} px-3.5 py-2 text-[12px] font-bold text-white shadow-md`}>
                <a.icon size={12}/>{a.label}
              </Link>
            ))}
          </div>

          {cats.map(c => (
            <div key={c.slug} className="border-b border-white/10 last:border-0">
              <div className="flex items-center">
                <Link onClick={() => setMobileOpen(false)} href={`/category/${c.slug}`} className="flex-1 py-3 text-[15px] font-semibold text-white">
                  {c.name}
                </Link>
                {c.subcategories.length > 0 && (
                  <button onClick={() => setMobileCat(mobileCat === c.slug ? null : c.slug)} className="shrink-0 p-2 text-white/60">
                    <ChevronDown size={16} className={`transition-transform ${mobileCat === c.slug ? 'rotate-180' : ''}`}/>
                  </button>
                )}
              </div>
              {mobileCat === c.slug && c.subcategories.length > 0 && (
                <div className="pb-3 pl-4">
                  <Link onClick={() => setMobileOpen(false)} href={`/category/${c.slug}`} className="block py-1 text-[13px] font-bold text-accent">সব প্রতিবেদন →</Link>
                  {c.subcategories.map(s => (
                    <Link key={s.slug} onClick={() => setMobileOpen(false)} href={`/category/${c.slug}/${s.slug}`} className="block py-1 pl-3 text-[13px] text-white/70">
                      {s.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <Link onClick={() => setMobileOpen(false)} href="/send-tip" className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-white">
            <Send size={15}/> গোপন তথ্য পাঠান
          </Link>
        </div>
      )}
    </header>
  )
}

export function Footer() {
  return (
    <footer className="mt-20 bg-primary text-white">
      <div className="mx-auto grid w-full max-w-[1160px] gap-10 px-5 py-12 lg:grid-cols-[1.3fr_1fr_1fr]">
        {/* Left — Logo + links + social */}
        <div>
          <Brand light/>
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/60">দুর্নীতির বিরুদ্ধে তথ্যভিত্তিক অনুসন্ধানী সাংবাদিকতা।</p>
          <nav className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-medium text-white/70">
            <Link href="/" className="hover:text-white">প্রচ্ছদ</Link>
            <Link href="/category/special-investigation" className="hover:text-white">অনুসন্ধান</Link>
            <Link href="/send-tip" className="hover:text-white">তথ্য পাঠান</Link>
            <Link href="/search" className="hover:text-white">সার্চ</Link>
          </nav>
          <div className="mt-5 flex gap-2">
            {[{ i: Globe, l: 'ওয়েব', h: '/' }, { i: AtSign, l: 'সোশ্যাল', h: '/' }, { i: Rss, l: 'আরএসএস', h: '/feed' }, { i: Mail, l: 'ইমেইল', h: 'mailto:info@corruptionnewsbd24.com' }].map(({ i: Icon, l, h }) => (
              <a key={l} href={h} aria-label={l} className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-white/60 transition-all hover:border-accent hover:bg-accent hover:text-ink"><Icon size={14}/></a>
            ))}
          </div>
        </div>

        {/* Middle — About Us */}
        <div>
          <h3 className="mb-3 text-[13px] font-bold uppercase tracking-wider text-accent">About Us</h3>
          <p className="text-[13px] leading-relaxed text-white/60">
            CorruptionNewsBD24 বাংলাদেশভিত্তিক ডিজিটাল ইনভেস্টিগেটিভ জার্নালিজম প্ল্যাটফর্ম — দুর্নীতি, অনিয়ম, ক্ষমতার অপব্যবহার ও জনস্বার্থসংশ্লিষ্ট বিষয় তুলে ধরা আমাদের মূল কাজ।
          </p>
          <Link href="/about" className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-bold text-accent transition-colors hover:text-white">
            বিস্তারিত পড়ুন <ArrowUpRight size={13}/>
          </Link>
          <div className="mt-5 border-t border-white/10 pt-4">
            <h4 className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-white/40">নীতিমালা</h4>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/privacy-policy" className="text-[13px] font-medium text-white/70 transition-colors hover:text-accent">গোপনীয়তা নীতি</Link>
              <Link href="/terms" className="text-[13px] font-medium text-white/70 transition-colors hover:text-accent">শর্তাবলী</Link>
              <Link href="/videos" className="text-[13px] font-medium text-white/70 transition-colors hover:text-accent">ভিডিও আর্কাইভ</Link>
            </div>
          </div>
        </div>

        {/* Right — 3 buttons */}
        <div className="flex flex-col gap-2.5">
          {[
            { href: '/send-tip', icon: '🔴', label: 'দুর্নীতির তথ্য দিন' },
            { href: '/send-documents', icon: '📂', label: 'গোপন নথি পাঠান' },
            { href: '/public-complaints', icon: '📢', label: 'জনঅভিযোগ করুন' },
          ].map(b => (
            <Link key={b.label} href={b.href} className="group flex items-center gap-3 rounded-lg border border-white/20 bg-white/5 px-4 py-3 transition-all hover:border-accent hover:bg-white/10">
              <span className="text-lg">{b.icon}</span>
              <span className="text-[13px] font-bold text-white group-hover:text-accent">{b.label}</span>
              <ArrowUpRight size={13} className="ml-auto shrink-0 text-white/30 transition-colors group-hover:text-accent"/>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex w-full max-w-[1160px] flex-col items-center justify-between gap-2.5 px-5 py-4 text-xs text-white/40 sm:flex-row sm:gap-4">
          <span className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center sm:justify-start sm:text-left">
            <span>© ২০২৬ CorruptionNewsBD24 — সর্বস্বত্ব সংরক্ষিত।</span>
            <a href="mailto:legal@corruptionnewsbd24.com" className="transition-colors hover:text-accent">legal@corruptionnewsbd24.com</a>
          </span>
          <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 sm:justify-end">
            <Link href="/privacy-policy" className="font-bold text-white/70 transition-colors hover:text-accent">গোপনীয়তা নীতি</Link>
            <Link href="/terms" className="font-bold text-white/70 transition-colors hover:text-accent">শর্তাবলী</Link>
            <Link href="/about" className="text-white/50 transition-colors hover:text-accent">আমাদের সম্পর্কে</Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
