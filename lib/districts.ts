import districts from '@/data/districts.json'

export type District = { name: string; slug: string; newsCount: number }
export type Division = { division: string; slug: string; districts: District[] }

export const getDivisions = () => districts as Division[]
export const getDivision = (slug: string) => getDivisions().find(d => d.slug === slug)
export const getTotalNewsCount = () => getDivisions().reduce((sum, d) => sum + d.districts.reduce((s, dist) => s + dist.newsCount, 0), 0)
