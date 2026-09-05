import Link from 'next/link'
import type { ReactNode } from 'react'
import { ShieldCheck, Mail, ArrowUpRight, History } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type LegalSection = {
  id: string
  icon: LucideIcon
  title: string
  body: ReactNode
}

type LegalPageProps = {
  eyebrow: string
  title: string
  intro: ReactNode
  updated: string
  seal: string
  accent?: 'letter' | 'terms'
  sections: LegalSection[]
}

export function LegalPage({ eyebrow, title, intro, updated, seal, accent = 'letter', sections }: LegalPageProps) {
  return (
    <main className="bg-gradient-to-b from-[#eef3ee] to-paper">
      {/* ── Hero with legal seal ── */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute inset-0 opacity-[0.55]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(15,94,61,0.12) 1px, transparent 0)', backgroundSize: '26px 26px' }}/>
        <div className="relative mx-auto w-full max-w-[1160px] px-5 pb-12 pt-16 md:pb-16">
          <div className="flex flex-col-reverse items-start gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-[1.4px] text-primary shadow-sm">
                <ShieldCheck size={14}/> {eyebrow}
              </span>
              <h1 className="mt-4 text-[clamp(36px,5.5vw,56px)] font-extrabold leading-tight tracking-tight">{title}</h1>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-subtle">{intro}</div>
              <p className="mt-6 inline-flex items-center gap-2 rounded-lg bg-black/[0.06] px-4 py-2 text-xs font-bold text-ink/70">
                <History size={14} className="text-accent"/> শেষ হালনাগাদ: {updated}
              </p>
            </div>

            <div className="group relative mx-auto shrink-0 md:mr-4 md:mx-0" aria-hidden="true">
              <div className="rotate-6 rounded-full p-2 transition-transform duration-500 group-hover:rotate-12">
                <div className="relative grid h-36 w-36 place-items-center rounded-full border-2 border-dashed border-primary/30 bg-white/70 shadow-xl shadow-ink/10 backdrop-blur-sm md:h-40 md:w-40">
                  <div className="grid h-[7rem] w-[7rem] place-items-center rounded-full bg-gradient-to-b from-primary to-deep text-white shadow-inner md:h-32 md:w-32">
                    <span className="text-center leading-none">
                      <ShieldCheck size={34} className="mx-auto text-accent"/>
                      <span className="mt-1 block text-[12px] font-extrabold tracking-wide">{seal}</span>
                    </span>
                  </div>
                  <span className="absolute -left-1 top-4 h-6 w-6 rounded-full bg-accent/20"/>
                  <span className="absolute -bottom-1 left-6 h-3 w-3 rounded-full bg-primary/25"/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Body: TOC + sections ── */}
      <section className="mx-auto grid w-full max-w-[1160px] items-start gap-8 px-5 py-12 md:py-16 lg:grid-cols-[300px_minmax(0,1fr)]">
        {/* TOC */}
        <nav className="lg:sticky lg:top-32" aria-label="এই পৃষ্ঠার সূচি">
          <div className="overflow-hidden border border-line bg-white shadow-sm">
            <div className="flex items-center gap-2 border-b border-line bg-chip/60 px-5 py-3.5">
              <span className="text-sm font-bold text-ink">পৃষ্ঠার সূচি</span>
            </div>
            <ul className="max-h-[70vh] overflow-y-auto p-3">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="group flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-primary/5">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-chip text-[11px] font-extrabold text-subtle transition-colors group-hover:bg-primary group-hover:text-white">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[13px] font-medium text-ink/80 transition-colors group-hover:text-primary">{s.title}</span>
                    <ArrowUpRight size={12} className="ml-auto shrink-0 text-subtle opacity-0 transition-opacity group-hover:opacity-100"/>
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className="group flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-accent/10">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-chip text-[11px] font-extrabold text-subtle transition-colors group-hover:bg-accent group-hover:text-ink">
                    {sections.length + 1 >= 10 ? '📮' : `0${sections.length + 1}`}
                  </span>
                  <span className="text-[13px] font-medium text-ink/80 transition-colors group-hover:text-amber-800">যোগাযোগ</span>
                </a>
              </li>
            </ul>
          </div>

          <blockquote className="mt-5 hidden border-l-[3px] border-primary py-1 pl-4 font-serif text-base leading-loose text-subtle lg:block">
            “স্বচ্ছতা, জবাবদিহি ও গোপন সূত্রের সুরক্ষা — এই তিনটি স্তম্ভের উপর দাঁড়িয়ে আমাদের সাংবাদিকতা।”
          </blockquote>
        </nav>

        {/* Sections */}
        <div className="min-w-0 space-y-6">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className={`scroll-mt-36 overflow-hidden border border-line bg-white p-6 shadow-sm md:p-8 border-t-[3px] ${accent === 'letter' ? 'border-t-primary' : i % 2 === 0 ? 'border-t-primary' : 'border-t-accent'}`}>
              <div className="mb-6 flex items-center gap-3.5">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-full text-white shadow-md shadow-ink/10 ${accent === 'letter' ? 'bg-gradient-to-br from-primary to-deep' : 'bg-gradient-to-br from-accent to-amber-700'}`}>
                  <s.icon size={21}/>
                </span>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-[1.2px] text-subtle">নীতি দলিল · {String(i + 1).padStart(2, '0')}</span>
                  <h2 className="text-[22px] font-bold leading-tight tracking-tight">{s.title}</h2>
                </div>
              </div>
              <div className="legal-body">{s.body}</div>
            </section>
          ))}

          {/* Contact */}
          <section id="contact" className="scroll-mt-36 relative overflow-hidden border border-line border-t-[3px] border-t-accent bg-gradient-to-br from-primary to-deep p-6 text-white shadow-lg md:p-9">
            <div className="pointer-events-none absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)', backgroundSize: '22px 22px' }}/>
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="flex items-center gap-2.5 text-2xl font-bold tracking-tight"><Mail size={24} className="text-accent"/> কোথায় যোগাযোগ করবেন?</h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/75">এই নীতি বা শর্ত সম্পর্কে কোনো প্রশ্ন, সংশোধনী বা উদ্বেগ থাকলে দয়া করে সরাসরি আমাদের নীতিসম্পর্কিত দপ্তরে ইমেইল করুন। আমরা যথাসম্ভব দ্রুত উত্তর দেওয়ার চেষ্টা করব।</p>
              </div>
              <a href="mailto:legal@corruptionnewsbd24.com" className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-accent px-5 py-3.5 text-sm font-bold text-ink transition-all hover:bg-white hover:shadow-lg">
                <Mail size={16}/> legal@corruptionnewsbd24.com
              </a>
            </div>
          </section>

          {/* Back home */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-subtle">এই নীতিমালা প্রেস-গবেষণার কাজের অংশ হিসেবে দায়িত্বশীলভাবে প্রস্তুত করা হয়েছে।</p>
            <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-deep">প্রচ্ছদে ফিরুন <ArrowUpRight size={15}/></Link>
          </div>
        </div>
      </section>
    </main>
  )
}