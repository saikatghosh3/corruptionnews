'use client'
import Link from 'next/link'
import { useState } from 'react'
import { MapPin, ChevronDown, ArrowUpRight, TrendingUp, X } from 'lucide-react'
import { getDivisions, getDivision, getTotalNewsCount } from '@/lib/districts'

export function DistrictSidebar() {
  const divisions = getDivisions()
  const total = getTotalNewsCount()
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <aside className="hidden lg:block lg:w-[300px] lg:shrink-0">
      <div className="sticky top-[120px] rounded-xl border border-line bg-white shadow-sm">
        {/* Header */}
        <div className="border-b border-line bg-gradient-to-r from-primary to-deep px-5 py-4">
          <div className="flex items-center gap-2 text-white">
            <MapPin size={16} className="text-accent"/>
            <h3 className="text-[15px] font-bold">জেলা ও স্থানীয় দুর্নীতি</h3>
          </div>
          <p className="mt-1 text-[11px] text-white/60">মোট প্রতিবেদন <span className="font-bold text-accent">{total.toLocaleString('bn-BD')}</span></p>
        </div>

        {/* Division list */}
        <div className="max-h-[500px] overflow-y-auto">
          {divisions.map(d => {
            const isOpen = expanded === d.slug
            const divisionTotal = d.districts.reduce((s, dist) => s + dist.newsCount, 0)
            return (
              <div key={d.slug} className="border-b border-line last:border-0">
                <button
                  onClick={() => setExpanded(isOpen ? null : d.slug)}
                  className={`flex w-full items-center justify-between px-5 py-3 text-left transition-colors ${isOpen ? 'bg-primary/5' : 'hover:bg-primary/5'}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`grid h-7 w-7 place-items-center rounded-lg text-[11px] font-bold transition-colors ${isOpen ? 'bg-primary text-white' : 'bg-chip text-primary'}`}>
                      {d.districts.length}
                    </span>
                    <div>
                      <span className={`block text-[13px] font-bold transition-colors ${isOpen ? 'text-primary' : 'text-ink'}`}>{d.division}</span>
                      <span className="text-[10px] text-subtle">{divisionTotal.toLocaleString('bn-BD')} টি প্রতিবেদন</span>
                    </div>
                  </div>
                  <ChevronDown size={14} className={`shrink-0 text-subtle transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}/>
                </button>

                {isOpen && (
                  <div className="bg-paper px-5 pb-3 pt-1">
                    {d.districts.map(dist => (
                      <Link
                        key={dist.slug}
                        href={`/division/${d.slug}`}
                        className="flex items-center justify-between rounded-lg px-3 py-2 text-[12px] transition-colors hover:bg-white hover:shadow-sm"
                      >
                        <span className="flex items-center gap-2 text-ink">
                          <span className="h-1 w-1 shrink-0 rounded-full bg-accent"/>
                          {dist.name}
                        </span>
                        <span className="flex items-center gap-1 text-subtle">
                          <TrendingUp size={10} className="text-primary/50"/>
                          {dist.newsCount}
                        </span>
                      </Link>
                    ))}
                    <Link
                      href={`/division/${d.slug}`}
                      className="mt-2 flex items-center justify-center gap-1 rounded-lg bg-primary/5 py-2 text-[11px] font-bold text-primary transition-colors hover:bg-primary hover:text-white"
                    >
                      সব দেখুন <ArrowUpRight size={11}/>
                    </Link>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Footer CTA */}
        <Link href="/category/district-local-corruption" className="flex items-center justify-center gap-2 border-t border-line bg-gradient-to-r from-accent/10 to-accent/5 px-5 py-3.5 text-[12px] font-bold text-primary transition-colors hover:bg-accent hover:text-white">
          <MapPin size={13}/> সব জেলার খবর দেখুন
        </Link>
      </div>
    </aside>
  )
}

export function DistrictMobileChips() {
  const divisions = getDivisions()
  const total = getTotalNewsCount()
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <div className="lg:hidden mb-6">
      {/* CTA Button */}
      <button
        onClick={() => setOpen(true)}
        className="flex w-full items-center justify-between rounded-xl bg-gradient-to-r from-primary to-deep px-4 py-3.5 shadow-lg shadow-primary/20"
      >
        <div className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/15 text-white">
            <MapPin size={15}/>
          </span>
          <div className="text-left">
            <span className="block text-[14px] font-bold text-white">জেলা ও স্থানীয় দুর্নীতি</span>
            <span className="text-[11px] text-white/60">মোট <span className="font-bold text-accent">{total.toLocaleString('bn-BD')}</span> প্রতিবেদন</span>
          </div>
        </div>
        <ArrowUpRight size={16} className="shrink-0 text-white/70"/>
      </button>

      {/* Full-screen bottom sheet overlay */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center lg:hidden">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setOpen(false)}/>

          {/* Sheet */}
          <div className="relative w-full max-h-[85vh] overflow-hidden rounded-t-2xl bg-white shadow-2xl">
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-gradient-to-r from-primary to-deep px-5 py-4">
              <div className="flex items-center gap-2 text-white">
                <MapPin size={16} className="text-accent"/>
                <div>
                  <h3 className="text-[15px] font-bold">জেলা ও স্থানীয় দুর্নীতি</h3>
                  <p className="text-[10px] text-white/50">মোট {total.toLocaleString('bn-BD')} প্রতিবেদন</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25">
                <X size={16}/>
              </button>
            </div>

            {/* Division list */}
            <div className="overflow-y-auto" style={{ maxHeight: 'calc(85vh - 130px)' }}>
              {divisions.map(d => {
                const isOpen = expanded === d.slug
                const divisionTotal = d.districts.reduce((s, dist) => s + dist.newsCount, 0)
                return (
                  <div key={d.slug} className="border-b border-line last:border-0">
                    <button
                      onClick={() => setExpanded(isOpen ? null : d.slug)}
                      className={`flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors ${isOpen ? 'bg-primary/5' : 'active:bg-primary/5'}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`grid h-8 w-8 place-items-center rounded-lg text-[11px] font-bold transition-colors ${isOpen ? 'bg-primary text-white' : 'bg-chip text-primary'}`}>
                          {d.districts.length}
                        </span>
                        <div>
                          <span className={`block text-[14px] font-bold transition-colors ${isOpen ? 'text-primary' : 'text-ink'}`}>{d.division}</span>
                          <span className="text-[11px] text-subtle">{divisionTotal.toLocaleString('bn-BD')} টি প্রতিবেদন</span>
                        </div>
                      </div>
                      <ChevronDown size={14} className={`shrink-0 text-subtle transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}/>
                    </button>

                    {isOpen && (
                      <div className="bg-paper px-5 pb-3 pt-1">
                        {d.districts.map(dist => (
                          <Link
                            key={dist.slug}
                            href={`/division/${d.slug}`}
                            onClick={() => setOpen(false)}
                            className="flex items-center justify-between rounded-lg px-3 py-2.5 text-[13px] transition-colors active:bg-white"
                          >
                            <span className="flex items-center gap-2 text-ink">
                              <span className="h-1 w-1 shrink-0 rounded-full bg-accent"/>
                              {dist.name}
                            </span>
                            <span className="flex items-center gap-1 text-subtle">
                              <TrendingUp size={10} className="text-primary/50"/>
                              {dist.newsCount}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 border-t border-line bg-white px-5 py-3">
              <Link href="/category/district-local-corruption" onClick={() => setOpen(false)} className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-amber-600 py-3 text-[13px] font-bold text-white shadow-md shadow-accent/20 transition-all active:scale-[0.98]">
                <MapPin size={14}/> সব জেলার খবর দেখুন
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
