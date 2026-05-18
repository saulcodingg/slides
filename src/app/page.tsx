'use client'

import SlideShow from '@/components/SlideShow'
import { slides, subtitle } from '@/data/common-commands'

export default function HomePage() {
  return <SlideShow slides={slides} subtitle={subtitle} />
}
