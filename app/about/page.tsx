import { Header, Footer } from '@/components/site/site-shell'
import { ShieldCheck, Target, BookOpen, Users } from 'lucide-react'

const mission = [
  'দুর্নীতি ও অনিয়মের তথ্যভিত্তিক অনুসন্ধান',
  'সরকারি ও উন্নয়ন প্রকল্পে জবাবদিহিতা নিশ্চিত করার প্রশ্ন তোলা',
  'জনস্বার্থসংশ্লিষ্ট গুরুত্বপূর্ণ তথ্য জনগণের সামনে তুলে ধরা',
  'ক্ষমতার অপব্যবহার ও প্রশাসনিক অনিয়মের অনুসন্ধান',
  'হুইসেলব্লোয়ার ও তথ্যদাতাদের জন্য দায়িত্বশীল সংবাদ পরিবেশ তৈরি',
  'নথি, তথ্য ও প্রমাণনির্ভর সাংবাদিকতাকে উৎসাহ দেওয়া',
  'জনগণের অধিকার ও স্বচ্ছতার পক্ষে কাজ করা',
]

const coverage = [
  { title: 'অনুসন্ধানী প্রতিবেদন', items: ['সরকারি প্রতিষ্ঠানের দুর্নীতি', 'সরকারি কর্মকর্তা-কর্মচারীর বিরুদ্ধে অনিয়মের অভিযোগ'] },
  { title: 'উন্নয়ন ও প্রকল্প', items: ['উন্নয়ন প্রকল্পে দুর্নীতি', 'প্রকল্পের অর্থ অপচয়'] },
  { title: 'Procurement Watch', items: ['টেন্ডার ও procurement অনিয়ম', 'ঘুষ ও নিয়োগ বাণিজ্যের অভিযোগ', 'পদোন্নতি ও পোস্টিং বাণিজ্যের অভিযোগ'] },
  { title: 'Government Watch', items: ['সরকারি মন্ত্রণালয়', 'অধিদপ্তর', 'স্বায়ত্তশাসিত প্রতিষ্ঠান', 'স্থানীয় সরকার'] },
  { title: 'Development Sector', items: ['LGED', 'Roads and Highways', 'PWD', 'পানি উন্নয়ন', 'সিটি কর্পোরেশন', 'পৌরসভা'] },
  { title: 'Political Accountability', items: ['রাজনৈতিক ব্যক্তির বিরুদ্ধে অভিযোগ', 'ক্ষমতার অপব্যবহার', 'রাজনৈতিক প্রভাব ও প্রশাসনিক সিদ্ধান্ত'] },
]

const audience = [
  'সাংবাদিক ও মিডিয়া পেশাজীবী',
  'সরকারি কর্মকর্তা ও প্রশাসনিক পর্যায়ের পাঠক',
  'নীতিনির্ধারক',
  'রাজনীতিবিদ ও রাজনৈতিক পর্যবেক্ষক',
  'আইনজীবী ও মানবাধিকারকর্মী',
  'ব্যবসায়ী ও corporate decision maker',
  'NGO ও development sector professionals',
  'গবেষক ও শিক্ষার্থী',
  'সচেতন নাগরিক',
  'বাংলাদেশ ও প্রবাসে অবস্থানরত বাংলা ভাষাভাষী পাঠক',
]

export default function AboutPage() {
  return (
    <>
      <Header/>
      <main className="bg-gradient-to-b from-[#eef3ee] to-paper">
        {/* ── Hero ── */}
        <section className="mx-auto w-full max-w-[1160px] px-5 pb-10 pt-16">
          <span className="text-xs font-bold uppercase tracking-[1.4px] text-primary">আমাদের সম্পর্কে</span>
          <h1 className="mt-3 text-[clamp(36px,5vw,56px)] font-extrabold leading-tight tracking-tight">CorruptionNewsBD24</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-subtle">
            CorruptionNewsBD24.com একটি বাংলাদেশভিত্তিক ডিজিটাল নিউজ ও ইনভেস্টিগেটিভ জার্নালিজম প্ল্যাটফর্ম, যেখানে দুর্নীতি, অনিয়ম, ক্ষমতার অপব্যবহার, সরকারি প্রকল্প, উন্নয়ন খাত, সরকারি ক্রয়, প্রশাসনিক অসঙ্গতি এবং জনস্বার্থসংশ্লিষ্ট বিষয়গুলোকে গুরুত্ব দিয়ে তুলে ধরা হয়।
          </p>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-subtle">
            আমাদের লক্ষ্য শুধু সংবাদ প্রকাশ করা নয়—বরং তথ্য, নথি, অনুসন্ধান, সংশ্লিষ্ট পক্ষের বক্তব্য এবং জনস্বার্থের ভিত্তিতে গুরুত্বপূর্ণ বিষয়গুলো সামনে আনা।
          </p>
          <blockquote className="mt-8 max-w-xl border-l-[3px] border-accent py-1 pl-5 font-serif text-xl leading-relaxed text-ink/80">
            &ldquo;দুর্নীতির বিরুদ্ধে তথ্যই সবচেয়ে শক্তিশালী অস্ত্র।&rdquo;
          </blockquote>
        </section>

        {/* ── Mission ── */}
        <section className="mx-auto w-full max-w-[1160px] px-5 py-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-white"><Target size={20}/></div>
            <h2 className="text-2xl font-bold tracking-tight">আমাদের লক্ষ্য</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {mission.map(m => (
              <div key={m} className="flex items-start gap-3 border border-line bg-white p-4 shadow-sm">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"/>
                <span className="text-[14px] leading-relaxed text-ink/80">{m}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── What We Cover ── */}
        <section className="mx-auto w-full max-w-[1160px] px-5 py-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-white"><BookOpen size={20}/></div>
            <h2 className="text-2xl font-bold tracking-tight">আমরা যা কভার করি</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coverage.map(c => (
              <div key={c.title} className="border border-line border-t-primary border-t-[3px] bg-white p-5 shadow-sm">
                <h3 className="mb-3 text-[15px] font-bold text-ink">{c.title}</h3>
                <ul className="space-y-1.5">
                  {c.items.map(item => (
                    <li key={item} className="flex items-start gap-2 text-[13px] text-subtle">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/40"/>{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── Whistleblower note ── */}
        <section className="mx-auto w-full max-w-[1160px] px-5 py-10">
          <div className="border border-accent/30 bg-accent/5 p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold"><ShieldCheck size={20} className="text-accent"/> Whistleblower &amp; Public Complaints</h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-subtle">
              জনস্বার্থসংশ্লিষ্ট তথ্য, অভিযোগ, নথি ও অনুসন্ধানযোগ্য বিষয় দায়িত্বশীলভাবে গ্রহণের জন্য একটি বিশেষ প্ল্যাটফর্ম।
            </p>
          </div>
        </section>

        {/* ── Audience ── */}
        <section className="mx-auto w-full max-w-[1160px] px-5 py-12 pb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-white"><Users size={20}/></div>
            <h2 className="text-2xl font-bold tracking-tight">আমাদের পাঠক ও দর্শক</h2>
          </div>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {audience.map(a => (
              <div key={a} className="flex items-center gap-3 border border-line bg-white px-4 py-3 shadow-sm">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"/>
                <span className="text-sm text-ink/80">{a}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer/>
    </>
  )
}
