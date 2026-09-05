import raw from '@/data/videos.json'

export type VideoNewsItem = {
  id: string
  youtubeId: string
  title: string
  category: string
  duration: string
  publishedAt: string
  views: string
  description: string
}

export const ITEMS = raw as VideoNewsItem[]
export const VIDEO_CHANNEL_URL = 'https://www.youtube.com/@CorruptionNewsBD24'

export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
export const ytWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`
export const ytEmbed = (id: string, autoplay = true) => `https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=${autoplay ? 1 : 0}`