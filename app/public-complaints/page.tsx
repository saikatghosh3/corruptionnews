'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Megaphone, EyeOff, Lock, Send, CheckCircle2, ArrowLeft, ShieldCheck, MapPin, Paperclip } from 'lucide-react'
import { Header, Footer } from '@/components/site/site-shell'

const trust = [
  { icon: EyeOff, title: 'গোপনীয়তা', text: 'আপনার পরিচয় সম্পূর্ণ গোপন রাখা হবে। চাইলে নাম ছাড়াই অভিযোগ দাখিল করতে পারেন।' },
  { icon: Lock, title: 'নিরাপদ ব্যবস্থা', text: 'সকল তথ্য এনক্রিপ্টেড। শুধুমাত্র অনুসন্ধানী দলের কাছে পৌঁছায়।' },
  { icon: Megaphone, title: 'দায়িত্বশীল প্রকাশ', text: 'যাচাইকৃত অভিযোগ জনস্বার্থে প্রকাশ করা হবে। প্রতিটি পক্ষের বক্তব্য নেওয়া হবে।' },
]
const complaintTypes = [
  'দুর্নীতি', 'ঘুষ', 'অনিয়ম', 'ক্ষমতার অপব্যবহার', 'টেন্ডার জালিয়াতি',
  'নিয়োগ বাণিজ্য', 'পোস্টিং বাণিজ্য', 'প্রকল্পে অনিয়ম', 'জনসেবায় অনিয়ম', 'অন্যান্য',
]

export default function PublicComplaints() {
  const [sent, setSent] = useState(false)
  return (
    <>
      <Header/>
      <main className="bg-gradient-to-b from-[#eef3ee] to-paper">
        <section className="mx-auto w-full max-w-[1160px] px-5 pb-12 pt-16">
          <span className="text-xs font-bold uppercase tracking-[1.4px] text-primary">জনঅভিযোগ</span>
          <h1 className="mt-3 text-[clamp(34px,5vw,56px)] font-extrabold leading-tight tracking-tight">জনঅভিযোগ করুন</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-subtle">
            আপনি কি কোনো দুর্নীতি, অনিয়ম বা ক্ষমতার অপব্যবহারের শিকার হয়েছেন? CorruptionNewsBD24 জনস্বার্থে অভিযোগ গ্রহণ করে এবং যাচাই করে প্রকাশ করে। আপনার একটি অভিযোগই হতে পারে পরিবর্তনের শুরু।
          </p>
          <div className="mt-9 grid max-w-4xl gap-4 sm:grid-cols-3">
            {trust.map(t => (
              <div key={t.title} className="flex flex-col gap-2 border border-line border-t-primary border-t-[3px] bg-white p-5 shadow-sm">
                <t.icon size={20} className="text-primary"/>
                <strong className="text-[15px]">{t.title}</strong>
                <span className="text-[13px] leading-relaxed text-subtle">{t.text}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-[1160px] items-start gap-8 px-5 pb-24 pt-6 lg:grid-cols-[300px_minmax(0,1fr)]">
          <aside className="flex flex-col gap-4 lg:sticky lg:top-28">
            <div className="bg-white p-6 shadow-sm border border-line">
              <h3 className="mb-3.5 font-bold">কীভাবে অভিযোগ করবেন?</h3>
              <ul className="list-disc space-y-1 pl-4 text-[13px] leading-loose text-subtle">
                <li>ঘটনার সময় ও স্থান উল্লেখ করুন</li>
                <li>জড়িত ব্যক্তি বা প্রতিষ্ঠানের নাম দিন</li>
                <li>যত সম্ভব প্রমাণ সংযুক্ত করুন</li>
                <li>আপনার সমস্যাটি কীভাবে জনস্বার্থের সঙ্গে সম্পর্কিত তা ব্যাখ্যা করুন</li>
              </ul>
            </div>
            <div className="border border-line border-t-accent border-t-[3px] bg-white p-6 shadow-sm">
              <h3 className="mb-2 font-bold"><MapPin size={16} className="inline text-primary"/> সরাসরি যোগাযোগ</h3>
              <p className="text-[13px] text-subtle">ইমেইল:</p>
              <a href="mailto:info@corruptionnewsbd24.com" className="text-[15px] font-bold text-primary hover:underline">info@corruptionnewsbd24.com</a>
              <p className="mt-3 flex items-start gap-1.5 text-xs leading-relaxed text-subtle"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-primary"/> পরিচয় মুছে পাঠাতে ভুলবেন না।</p>
            </div>
          </aside>

          {sent ? (
            <div className="flex flex-col items-center gap-4 border border-line border-t-primary border-t-4 bg-white px-7 py-16 text-center shadow-lg shadow-ink/5 md:px-12">
              <CheckCircle2 size={46} className="text-primary"/>
              <h2 className="m-0 text-3xl font-extrabold tracking-tight">ধন্যবাদ!</h2>
              <p className="max-w-md leading-relaxed text-subtle">আপনার অভিযোগটি আমাদের কাছে পৌঁছেছে। যাচাই করে প্রয়োজনীয় ব্যবস্থা নেওয়া হবে।</p>
              <Link href="/" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-deep"><ArrowLeft size={16}/> প্রচ্ছদে ফিরুন</Link>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="border border-line bg-white p-7 shadow-xl shadow-ink/5 md:p-9">
              <h2 className="mb-6 text-2xl font-bold tracking-tight">অভিযোগ দাখিল ফর্ম</h2>
              <label className="mb-4 block text-[13.5px] font-semibold">অভিযোগের ধরন
                <select required defaultValue="" className="mt-1.5 block w-full rounded-sm border border-line bg-paper px-3 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-3 focus:ring-primary/15">
                  <option value="" disabled>নির্বাচন করুন</option>
                  {complaintTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </label>
              <label className="mb-4 block text-[13.5px] font-semibold">অভিযোগের বিবরণ
                <textarea required rows={7} placeholder="ঘটনাটি যত বিস্তারিত পারেন লিখুন—সময়, স্থান, জড়িত ব্যক্তি..." className="mt-1.5 block w-full rounded-sm border border-line bg-paper px-3 py-3 text-sm leading-relaxed outline-none transition-all focus:border-primary focus:ring-3 focus:ring-primary/15"/>
              </label>
              <label className="mb-4 block text-[13.5px] font-semibold"><span className="inline-flex items-center gap-1.5"><Paperclip size={14}/> প্রমাণ/নথি (ঐচ্ছিক)</span>
                <input placeholder="ড্রাইভ/ফাইল লিংক দিন" className="mt-1.5 block w-full rounded-sm border border-line bg-paper px-3 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-3 focus:ring-primary/15"/>
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-[13.5px] font-semibold">আপনার নাম (ঐচ্ছিক)
                  <input placeholder="নাম লিখতে না-ও পারেন" className="mt-1.5 block w-full rounded-sm border border-line bg-paper px-3 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-3 focus:ring-primary/15"/>
                </label>
                <label className="block text-[13.5px] font-semibold">যোগাযোগের মাধ্যম (ঐচ্ছিক)
                  <input placeholder="ইমেইল / ফোন" className="mt-1.5 block w-full rounded-sm border border-line bg-paper px-3 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-3 focus:ring-primary/15"/>
                </label>
              </div>
              <label className="mt-2 mb-4 flex cursor-pointer items-center gap-2.5 text-[13.5px] font-semibold">
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-primary"/> আমি চাই আমার পরিচয় সম্পূর্ণ গোপন থাকুক
              </label>
              <button type="submit" className="w-full inline-flex items-center justify-center gap-2 bg-accent px-5 py-4 text-[15px] font-bold text-ink transition-colors hover:bg-deep hover:text-white"><Send size={16}/> নিরাপদে পাঠিয়ে দিন</button>
            </form>
          )}
        </section>
      </main>
      <Footer/>
    </>
  )
}
