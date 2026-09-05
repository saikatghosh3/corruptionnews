import type { Metadata } from 'next'
import { Header, Footer } from '@/components/site/site-shell'
import { VideoArchive } from '@/components/site/video-archive'

export const metadata: Metadata = {
  title: 'ভিডিও আর্কাইভ',
  description: 'দুর্নীতির সব ভিডিও প্রতিবেদন এক জায়গায় — অনুসন্ধান, অর্থপাচার, ব্যাংক ও সরকারি দুর্নীতির প্রামাণ্য ভিডিও।',
}

export default function VideosPage() {
  return (
    <>
      <Header/>
      <VideoArchive/>
      <Footer/>
    </>
  )
}