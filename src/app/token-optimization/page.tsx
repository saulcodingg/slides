'use client'
import SlideShow from '@/components/SlideShow'
import { slides, subtitle } from '@/data/token-optimization'

export default function Page() {
  return <SlideShow slides={slides} subtitle={subtitle} />
}
