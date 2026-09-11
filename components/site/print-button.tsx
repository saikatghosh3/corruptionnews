'use client'
import { Printer } from 'lucide-react'

export function PrintButton({ title }: { title: string }) {
  const print = () => {
    const prev = document.title
    document.title = `${title} — CorruptionNewsBD24`
    const restore = () => {
      document.title = prev
      window.removeEventListener('afterprint', restore)
    }
    window.addEventListener('afterprint', restore)
    window.print()
  }

  return (
    <button type="button" onClick={print}
      className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-2.5 text-sm font-medium transition-colors hover:border-primary hover:text-primary">
      <Printer size={15}/> প্রিন্ট করুন
    </button>
  )
}