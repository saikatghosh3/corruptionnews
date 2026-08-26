import Image from 'next/image'
import Link from 'next/link'
import type { NewsArticle, Badge } from '@/types/news'

const BADGE_STYLES: Record<Badge, { label: string; cls: string }> = {
  trending: { label: '🔥 Trending', cls: 'bg-red text-white shadow-lg shadow-red/30' },
  new:      { label: '✨ New', cls: 'bg-red-light text-white shadow-lg shadow-red-light/30' },
  popular:  { label: '⭐ Popular', cls: 'bg-gradient-to-r from-red to-red-light text-white shadow-lg shadow-red/30' },
  exclusive:{ label: '🎯 Exclusive', cls: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30' },
  breaking: { label: '⚡ Breaking', cls: 'bg-gradient-to-r from-red via-red-light to-red text-white shadow-lg shadow-red/40 animate-pulse' },
  update:   { label: '🔄 Update', cls: 'bg-deep text-white shadow-lg shadow-deep/30' },
}

export function NewsCard({ article, featured = false }: { article: NewsArticle; featured?: boolean }) {
  const featuredCls = featured
    ? 'grid lg:grid-cols-[1.35fr_1fr] bg-white border border-line shadow-[0_14px_34px_rgba(23,32,29,.07)]'
    : 'flex h-full flex-col bg-white border border-line hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10'

  const badge = article.badge ? BADGE_STYLES[article.badge] : null

  return (
    <article className={`transition-all duration-300 ${featuredCls}`}>
      <Link href={`/news/${article.slug}`} className={`group relative block overflow-hidden ${featured ? 'aspect-video lg:aspect-auto lg:h-full lg:min-h-[340px]' : 'aspect-video shrink-0'}`}>
        <Image src={article.image} alt={article.title} fill sizes={featured ? '(max-width:1024px) 100vw, 58vw' : '(max-width:768px) 100vw, 33vw'} className="object-cover transition-transform duration-500 group-hover:scale-105"/>
        <span className="absolute bottom-3.5 left-3.5 bg-primary px-2.5 py-1 text-[11px] font-semibold text-white">{article.category}</span>
        {badge && (
          <span className={`absolute top-3 left-3 flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold ${badge.cls}`}>
            {badge.label}
          </span>
        )}
      </Link>
      <div className={`flex flex-col ${featured ? 'justify-center p-7 lg:p-10' : 'flex-1 p-5'}`}>
        <div className="flex items-center gap-2 text-xs text-subtle">{article.date}<i className="h-1 w-1 rounded-full bg-accent"/>{article.readTime}</div>
        <h2 className={`${featured ? 'mt-3 text-2xl leading-snug lg:text-[38px] lg:leading-tight' : 'mt-2.5 line-clamp-2 text-[21px] leading-snug'} font-bold`}>
          <Link href={`/news/${article.slug}`} className="transition-colors hover:text-primary">{article.title}</Link>
        </h2>
        <p className={`text-sm leading-relaxed text-subtle ${featured ? 'mt-3' : 'mt-2 mb-4 line-clamp-3'}`}>{article.summary}</p>
        <div className={`${featured ? '' : 'mt-auto'} border-t border-line pt-3 text-xs font-medium text-subtle`}>{article.author}</div>
      </div>
    </article>
  )
}

export function NewsGrid({ articles, cols = 3 }: { articles: NewsArticle[]; cols?: number }) {
  return (
    <div className={`grid auto-rows-fr gap-5 ${cols === 3 ? 'md:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'}`}>
      {articles.map(a => <NewsCard key={a.slug} article={a}/>)}
    </div>
  )
}
