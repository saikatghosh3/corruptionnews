import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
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
                return (
                  <section key={slug} className="pb-10">
                    <div className="mb-6 flex items-end justify-between gap-5">
                      <div>
                        <h2 className="text-[26px] font-bold leading-tight tracking-tight">{CATEGORY_NAMES[slug]}</h2>
                      </div>
                      <Link href={`/category/${slug}`} className="mb-1.5 inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-deep">
                        সব দেখুন <ArrowUpRight size={15}/>
                      </Link>
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-2">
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
