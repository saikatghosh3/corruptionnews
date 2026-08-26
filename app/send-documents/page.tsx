'use client'
import { useState } from 'react'
import Link from 'next/link'
import { FileText, EyeOff, Lock, Send, CheckCircle2, ArrowLeft, ShieldCheck, Paperclip } from 'lucide-react'
import { Header, Footer } from '@/components/site/site-shell'

const trust = [
  { icon: EyeOff, title: 'সম্পূর্ণ গোপনীয়তা', text: 'নথি পাঠানোর সময় আপনার পরিচয় সম্পূর্ণ গোপন থাকবে। উৎস রক্ষায় আমরা কঠোর।' },
  { icon: Lock, title: 'নিরাপদ সংরক্ষণ', text: 'পাঠানো নথি এনক্রিপ্টেড চ্যানেলে শুধুমাত্র অনুসন্ধানী দলের কাছে পৌঁছায়।' },
  { icon: FileText, title: 'যেকোনো ধরনের নথি', text: 'PDF, ছবি, স্ক্রিনশট, অডিও, ভিডিও — যেকোনো প্রমাণ গ্রহণযোগ্য।' },
]
const docTypes = ['সরকারি নথি/ফাইল', 'টেন্ডার ডকুমেন্ট', 'অডিট রিপোর্ট', 'চুক্তিপত্র', 'অফিস আদেশ/নির্দেশনা', 'তদন্ত রিপোর্ট', 'আদালতের নথি', 'ফাঁস হওয়া চিঠিপত্র', 'অন্যান্য']

export default function SendDocuments() {
  const [sent, setSent] = useState(false)
  return (
    <>
      <Header/>
      <main className="bg-gradient-to-b from-[#eef3ee] to-paper">
        <section className="mx-auto w-full max-w-[1160px] px-5 pb-12 pt-16">
          <span className="text-xs font-bold uppercase tracking-[1.4px] text-primary">ফাঁস হওয়া নথি / Document Leak</span>
          <h1 className="mt-3 text-[clamp(34px,5vw,56px)] font-extrabold leading-tight tracking-tight">গোপন নথি পাঠান</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-subtle">
            আপনার কাছে এমন কোনো সরকারি, বেসরকারি বা গুরুত্বপূর্ণ নথি আছে যা জনসাধারণের জানা উচিত? CorruptionNewsBD24-এর অনুসন্ধানী দল প্রতিটি নথি যাচাই করে দায়িত্বশীলভাবে প্রকাশ করে। আপনার একটি নথিই হতে পারে পরের বড় অনুসন্ধানের ভিত্তি।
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
              <h3 className="mb-3.5 font-bold">কোন ধরনের নথি পাঠাতে পারেন?</h3>
              <ul className="space-y-1.5 text-[13px] text-subtle">
                {docTypes.map(d => <li key={d} className="flex items-start gap-2"><span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary/40"/>{d}</li>)}
              </ul>
            </div>
            <div className="border border-line border-t-accent border-t-[3px] bg-white p-6 shadow-sm">
              <h3 className="mb-2 font-bold"><ShieldCheck size={16} className="inline text-primary"/> নিরাপত্তা</h3>
              <p className="text-[13px] leading-relaxed text-subtle">ফরওয়ার্ড করা মেইলে আপনার পরিচয় মুছে পাঠাতে ভুলবেন না। পাসওয়ার্ড-প্রোটেক্টেড ফাইল ব্যবহার করতে পারেন।</p>
            </div>
          </aside>

          {sent ? (
            <div className="flex flex-col items-center gap-4 border border-line border-t-primary border-t-4 bg-white px-7 py-16 text-center shadow-lg shadow-ink/5 md:px-12">
              <CheckCircle2 size={46} className="text-primary"/>
              <h2 className="m-0 text-3xl font-extrabold tracking-tight">ধন্যবাদ!</h2>
              <p className="max-w-md leading-relaxed text-subtle">আপনার নথিটি আমাদের অনুসন্ধানী দলের কাছে পৌঁছেছে। প্রয়োজন হলে যাচাইয়ের জন্য আমরা যোগাযোগ করতে পারি।</p>
              <Link href="/" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-deep"><ArrowLeft size={16}/> প্রচ্ছদে ফিরুন</Link>
            </div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); setSent(true) }} className="border border-line bg-white p-7 shadow-xl shadow-ink/5 md:p-9">
              <h2 className="mb-6 text-2xl font-bold tracking-tight">নথি পাঠানোর ফর্ম</h2>
              <label className="mb-4 block text-[13.5px] font-semibold">নথির ধরন
                <select required defaultValue="" className="mt-1.5 block w-full rounded-sm border border-line bg-paper px-3 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-3 focus:ring-primary/15">
                  <option value="" disabled>নির্বাচন করুন</option>
                  {docTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </label>
              <label className="mb-4 block text-[13.5px] font-semibold">নথির বিবরণ
                <textarea required rows={5} placeholder="এই নথিটি কী সম্পর্কে, কেন গুরুত্বপূর্ণ..." className="mt-1.5 block w-full rounded-sm border border-line bg-paper px-3 py-3 text-sm leading-relaxed outline-none transition-all focus:border-primary focus:ring-3 focus:ring-primary/15"/>
              </label>
              <label className="mb-4 block text-[13.5px] font-semibold"><span className="inline-flex items-center gap-1.5"><Paperclip size={14}/> নথি/ফাইল লিংক</span>
                <input required placeholder="ড্রাইভ/ফাইল লিংক দিন" className="mt-1.5 block w-full rounded-sm border border-line bg-paper px-3 py-3 text-sm outline-none transition-all focus:border-primary focus:ring-3 focus:ring-primary/15"/>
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
