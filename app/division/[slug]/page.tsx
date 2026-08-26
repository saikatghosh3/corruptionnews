import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowUpRight, ChevronRight, MapPin, TrendingUp, Building2, Landmark, Users, LandPlot } from 'lucide-react'
import { Header, Footer } from '@/components/site/site-shell'
import { getDivision, getDivisions } from '@/lib/districts'
import { getNewsByCategory } from '@/lib/news'

export function generateStaticParams() { return getDivisions().map(d => ({ slug: d.slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const d = getDivision(slug)
  if (!d) notFound()
  return { title: `${d.division} দুর্নীতি — CorruptionNewsBD24`, description: `${d.division} বিভাগের স্থানীয় প্রশাসন, উপজেলা ও পৌরসভার দুর্নীতির প্রতিবেদন` }
}

const LOCAL_BODY_TYPES = [
  { icon: Landmark, name: 'স্থানীয় প্রশাসন', desc: 'উপজেলা প্রশাসন ও স্থানীয় সরকার' },
  { icon: Building2, name: 'পৌরসভা', desc: 'পৌরসভা ও নগর সেবায় অনিয়ম' },
  { icon: Users, name: 'ইউনিয়ন পরিষদ', desc: 'ইউনিয়ন পরিষদের দুর্নীতি' },
  { icon: LandPlot, name: 'স্থানীয় প্রকল্প', desc: 'উন্নয়ন প্রকল্পে অনিয়ম' },
]

export default async function DivisionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const division = getDivision(slug)
  if (!division) notFound()

  const articles = getNewsByCategory('district-local-corruption')
  const divisionTotal = division.districts.reduce((s, d) => s + d.newsCount, 0)

  return (
    <>
      <Header/>
      <main className="mx-auto w-full max-w-[1160px] px-5 py-16">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs text-subtle">
          <Link href="/" className="hover:text-primary">হোম</Link>
          <ChevronRight size={12}/>
          <Link href="/category/district-local-corruption" className="hover:text-primary">জেলা ও স্থানীয় দুর্নীতি</Link>
          <ChevronRight size={12}/>
          <span className="font-medium text-ink">{division.division}</span>
        </nav>

        {/* Hero */}
        <div className="mt-10 rounded-2xl bg-gradient-to-br from-primary via-deep to-primary p-8 lg:p-12">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/15 text-white">
              <MapPin size={22}/>
            </span>
            <div>
              <h1 className="text-[clamp(32px,5vw,48px)] font-extrabold leading-tight text-white">{division.division} বিভাগ</h1>
              <p className="mt-1 text-sm text-white/60">মোট <span className="font-bold text-accent">{divisionTotal.toLocaleString('bn-BD')}</span> টি প্রতিবেদন · <span className="font-bold text-accent">{division.districts.length}</span> টি জেলা</p>
            </div>
          </div>
        </div>

        {/* District grid */}
        <section className="mt-10">
          <h2 className="mb-6 text-xl font-bold tracking-tight">জেলা সমূহ</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {division.districts.map(d => (
              <Link
                key={d.slug}
                href={`/category/district-local-corruption`}
                className="group flex items-center justify-between rounded-xl border border-line bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-lg hover:shadow-ink/5"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/5 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <MapPin size={16}/>
                  </span>
                  <div>
                    <span className="block text-[14px] font-bold text-ink group-hover:text-primary">{d.name}</span>
                    <span className="text-[11px] text-subtle">জেলা</span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 rounded-full bg-chip px-3 py-1 text-[12px] font-bold text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <TrendingUp size={11}/>
                  {d.newsCount}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* What we cover */}
        <section className="mt-14">
          <h2 className="mb-6 text-xl font-bold tracking-tight">যেসব বিষয় তুলে ধরা হয়</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LOCAL_BODY_TYPES.map(t => (
              <div key={t.name} className="rounded-xl border border-line bg-white p-5">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent/10 text-accent">
                  <t.icon size={18}/>
                </div>
                <h3 className="mt-3 text-[14px] font-bold text-ink">{t.name}</h3>
                <p className="mt-1 text-[12px] leading-relaxed text-subtle">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Sample news */}
        {articles.length > 0 && (
          <section className="mt-14">
            <div className="mb-6 flex items-end justify-between gap-5">
              <h2 className="text-xl font-bold tracking-tight">সাম্প্রতিক প্রতিবেদন</h2>
              <Link href="/category/district-local-corruption" className="mb-1.5 inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-deep">
                সব দেখুন <ArrowUpRight size={15}/>
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {articles.slice(0, 6).map(a => (
                <article key={a.slug} className="group flex h-full flex-col border border-line bg-white transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10">
                  <div className="flex flex-col flex-1 p-5">
                    <div className="flex items-center gap-2 text-xs text-subtle">
                      {a.date}
                      <i className="h-1 w-1 rounded-full bg-accent"/>
                      {a.readTime}
                    </div>
                    <h3 className="mt-2.5 line-clamp-2 text-[18px] font-bold leading-snug">
                      <Link href={`/news/${a.slug}`} className="transition-colors hover:text-primary">{a.title}</Link>
                    </h3>
                    <p className="mt-2 mb-4 line-clamp-3 text-sm leading-relaxed text-subtle">{a.summary}</p>
                    <div className="mt-auto border-t border-line pt-3 text-xs font-medium text-subtle">{a.author}</div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer/>
    </>
  )
}
