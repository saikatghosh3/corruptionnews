import Link from 'next/link'
import {
  ArrowUpRight, Search, Landmark, Building2, FileText, HeartHandshake, Scale,
  Banknote, Briefcase, Gavel, Shield, FileWarning, BarChart3, MapPin, RefreshCw, CheckCheck, PenLine,
  type LucideIcon,
} from 'lucide-react'
import { Header, Footer } from '@/components/site/site-shell'
import { NewsTicker } from '@/components/site/news-ticker'
import { TypingHeading } from '@/components/site/typing-heading'
import { NewsCard } from '@/components/news/news-card'
import { DistrictSidebar, DistrictMobileChips } from '@/components/site/district-sidebar'
import { VideoNewsSection } from '@/components/site/video-news'
import { getFeaturedNews, getNewsByCategory } from '@/lib/news'

const HOME_CATEGORIES = [
  'special-investigation',
  'government-corruption',
  'development-projects',
  'tender-procurement',
  'public-service-corruption',
  'power-politics-accountability',
  'economy-bank-finance',
  'corporate-business',
  'law-courts-justice',
  'whistleblower',
  'document-leak',
  'corruption-data',
  'district-local-corruption',
  'follow-up',
  'fact-check',
  'opinion-analysis',
] as const

const CATEGORY_NAMES: Record<string, string> = {
  'special-investigation': 'বিশেষ অনুসন্ধান',
  'government-corruption': 'সরকারি দুর্নীতি',
  'development-projects': 'উন্নয়ন ও প্রকল্প',
  'tender-procurement': 'টেন্ডার ও Procurement',
  'public-service-corruption': 'জনসেবা দুর্নীতি',
  'power-politics-accountability': 'রাজনীতি ও ক্ষমতা',
  'economy-bank-finance': 'অর্থ ও ব্যাংক',
  'corporate-business': 'কর্পোরেট দুর্নীতি',
  'law-courts-justice': 'আইন ও আদালত',
  'whistleblower': 'Whistleblower',
  'document-leak': 'ফাঁস হওয়া নথি',
  'corruption-data': 'দুর্নীতির ডাটা',
  'district-local-corruption': 'জেলা দুর্নীতি',
  'follow-up': 'Follow-Up',
  'fact-check': 'Fact Check',
  'opinion-analysis': 'মতামত',
}

type CategoryTheme = {
  gradient: string
  icon: LucideIcon
  chip: string
}

const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  'special-investigation':           { gradient: 'from-rose-950 via-red-900 to-rose-800',      icon: Search,                      chip: 'bg-amber-400 text-rose-950' },
  'government-corruption':           { gradient: 'from-orange-600 via-amber-600 to-yellow-500', icon: Landmark,                    chip: 'bg-white text-amber-700' },
  'development-projects':            { gradient: 'from-sky-700 via-blue-700 to-indigo-800',    icon: Building2,                   chip: 'bg-white text-sky-700' },
  'tender-procurement':              { gradient: 'from-violet-700 via-purple-700 to-fuchsia-700', icon: FileText,                  chip: 'bg-white text-violet-700' },
  'public-service-corruption':       { gradient: 'from-teal-700 via-emerald-700 to-green-800', icon: HeartHandshake,              chip: 'bg-white text-teal-700' },
  'power-politics-accountability':   { gradient: 'from-slate-800 via-slate-900 to-zinc-950',   icon: Scale,                       chip: 'bg-amber-400 text-slate-950' },
  'economy-bank-finance':            { gradient: 'from-emerald-800 via-green-700 to-lime-700', icon: Banknote,                    chip: 'bg-white text-emerald-700' },
  'corporate-business':              { gradient: 'from-indigo-800 via-blue-800 to-slate-900',  icon: Briefcase,                   chip: 'bg-white text-indigo-700' },
  'law-courts-justice':              { gradient: 'from-red-700 via-rose-700 to-pink-700',      icon: Gavel,                       chip: 'bg-amber-300 text-red-800' },
  'whistleblower':                   { gradient: 'from-cyan-700 via-sky-700 to-blue-800',      icon: Shield,                      chip: 'bg-white text-cyan-700' },
  'document-leak':                   { gradient: 'from-amber-500 via-orange-600 to-red-600',   icon: FileWarning,                 chip: 'bg-white text-orange-600' },
  'corruption-data':                 { gradient: 'from-pink-600 via-fuchsia-600 to-purple-700', icon: BarChart3,                  chip: 'bg-white text-fuchsia-600' },
  'district-local-corruption':       { gradient: 'from-lime-800 via-green-800 to-emerald-900', icon: MapPin,                      chip: 'bg-white text-green-700' },
  'follow-up':                       { gradient: 'from-sky-600 via-cyan-600 to-teal-600',      icon: RefreshCw,                   chip: 'bg-white text-cyan-700' },
  'fact-check':                      { gradient: 'from-purple-800 via-violet-800 to-indigo-900', icon: CheckCheck,                chip: 'bg-white text-violet-700' },
  'opinion-analysis':                { gradient: 'from-zinc-700 via-zinc-800 to-neutral-900',  icon: PenLine,                     chip: 'bg-amber-400 text-zinc-900' },
}

function CategoryHeader({ slug, theme }: { slug: string; theme: CategoryTheme }) {
  const Icon = theme.icon
  return (
    <div className={`relative flex items-center justify-between gap-3 overflow-hidden rounded-lg bg-gradient-to-r px-4 py-2.5 shadow-sm ${theme.gradient}`}>
      <Icon size={90} strokeWidth={1.1} className="pointer-events-none absolute -right-3 -top-7 text-white opacity-[0.1]" aria-hidden="true"/>
      <div className="flex min-w-0 items-center gap-2.5">
        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg shadow-sm ${theme.chip}`}>
          <Icon size={17}/>
        </span>
        <h2 className="truncate font-serif text-[18px] font-bold leading-tight tracking-tight text-white">
          {CATEGORY_NAMES[slug]}
        </h2>
      </div>
      <Link href={`/category/${slug}`} className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-white/15 px-3 py-1.5 text-xs font-bold text-white ring-1 ring-white/30 transition-all hover:bg-white hover:text-ink">
        সব দেখুন <ArrowUpRight size={13}/>
      </Link>
    </div>
  )
}

export default function Home() {
  const featured = getFeaturedNews()[0]

  return (
    <>
      <Header/>
      <NewsTicker/>
      <main>
        {/* ── Hero ── */}
        <section className="mx-auto w-full max-w-[1160px] px-5 pb-20 pt-24">
          <div className="text-xs font-bold uppercase tracking-[1.4px] text-primary">দুর্নীতিবিরোধী সাংবাদিকতা <span className="px-2 text-accent">●</span> ২৪ আগস্ট ২০২৬</div>
          <TypingHeading/>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-subtle">নথি, তথ্য ও মাঠপর্যায়ের অনুসন্ধানে CorruptionNewsBD24 তুলে আনে জনস্বার্থের গল্প—যে গল্পগুলো জানা জরুরি।</p>
          <Link href="/category/special-investigation" className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-deep">সব অনুসন্ধান দেখুন <ArrowUpRight size={17}/></Link>
        </section>

        {/* ── Featured ── */}
        {featured && (
          <section className="mx-auto w-full max-w-[1160px] px-5 pb-12">
            <div className="mb-7 flex items-end justify-between gap-5">
              <div>
                <span className="block text-xs font-bold uppercase tracking-[1.4px] text-primary">প্রধান প্রতিবেদন</span>
                <h2 className="mt-1.5 text-[34px] font-bold leading-tight tracking-tight">আজকের অনুসন্ধান</h2>
              </div>
              <span className="mb-2 h-px flex-1 bg-line"/>
            </div>
            <NewsCard article={featured} featured/>
          </section>
        )}

        {/* ── Video news ── */}
        <VideoNewsSection/>

        {/* ── Category sections with sidebar ── */}
        <div className="mx-auto w-full max-w-[1160px] px-5">
          {/* Mobile: district chips */}
          <DistrictMobileChips/>

          <div className="flex gap-8 py-10">
            {/* Main content */}
            <div className="min-w-0 flex-1">
              {HOME_CATEGORIES.map(slug => {
                const articles = getNewsByCategory(slug).slice(0, 3)
                if (articles.length === 0) return null
                const theme = CATEGORY_THEMES[slug]
                return (
                  <section key={slug} className="pb-12">
                    {theme && <CategoryHeader slug={slug} theme={theme}/>}
                    <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
                      {articles.map(a => <NewsCard key={a.slug} article={a}/>)}
                    </div>
                  </section>
                )
              })}
            </div>

            {/* Desktop sidebar */}
            <DistrictSidebar/>
          </div>
        </div>

      </main>
      <Footer/>
    </>
  )
}
