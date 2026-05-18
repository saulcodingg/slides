'use client'

import { useState, useEffect, useCallback } from 'react'
import type { SlideData } from '@/types/slides'
import BrandBar from './BrandBar'
import CoverSlide from './slides/CoverSlide'
import CmdSlide from './slides/CmdSlide'
import SummarySlide from './slides/SummarySlide'

function renderSlide(slide: SlideData) {
  switch (slide.type) {
    case 'cover':   return <CoverSlide {...slide} />
    case 'cmd':     return <CmdSlide {...slide} />
    case 'summary': return <SummarySlide {...slide} />
  }
}

interface Props {
  slides: SlideData[]
  subtitle: string
}

export default function SlideShow({ slides, subtitle }: Props) {
  const [current, setCurrent] = useState(0)
  const [exiting, setExiting] = useState<number | null>(null)

  const goTo = useCallback((n: number) => {
    if (n < 0 || n >= slides.length) return
    setExiting(current)
    setCurrent(n)
    setTimeout(() => setExiting(null), 450)
  }, [current, slides.length])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goTo(current + 1)
      if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   goTo(current - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, goTo])

  const progress = ((current + 1) / slides.length) * 100
  const nextLabel = current === slides.length - 2 ? 'Tổng kết →'
                  : current === slides.length - 1 ? 'Xong ✓'
                  : 'Tiếp →'

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-bg text-[#0f172a]">
      {/* Progress bar */}
      <div
        className="h-[3px] flex-shrink-0 progress-gradient"
        style={{ width: `${progress}%`, transition: 'width 0.4s ease' }}
      />

      <BrandBar subtitle={subtitle} />

      {/* Slides */}
      <div className="flex-1 relative overflow-hidden">
        {slides.map((slide, i) => {
          const isActive = i === current
          const isExit   = i === exiting
          return (
            <div
              key={i}
              className="slide-base"
              style={{
                opacity:   isActive ? 1 : 0,
                transform: isActive ? 'translateX(0)' : isExit ? 'translateX(-60px)' : 'translateX(60px)',
                pointerEvents: isActive ? 'all' : 'none',
              }}
            >
              {renderSlide(slide)}
            </div>
          )
        })}
      </div>

      {/* Nav */}
      <nav className="flex justify-center items-center gap-5 px-4 py-3.5 flex-shrink-0 border-t border-border bg-surface shadow-[0_-2px_8px_rgba(0,0,0,0.04)]">
        <button
          onClick={() => goTo(current - 1)}
          disabled={current === 0}
          className="bg-surface border-[1.5px] border-border text-[#0f172a] px-[26px] py-[9px] rounded-lg text-[14px] font-semibold cursor-pointer transition-all hover:bg-bg hover:border-accent hover:shadow-[0_2px_8px_rgba(26,108,240,0.12)] disabled:opacity-30 disabled:cursor-default"
        >← Trước</button>

        <span className="text-[14px] text-muted min-w-[80px] text-center">
          {current + 1} / {slides.length}
        </span>

        <button
          onClick={() => goTo(current + 1)}
          disabled={current === slides.length - 1}
          className="bg-gradient-to-br from-accent to-accent-2 text-white px-[26px] py-[9px] rounded-lg text-[14px] font-semibold cursor-pointer shadow-[0_4px_12px_rgba(26,108,240,0.30)] transition-all hover:brightness-105 disabled:opacity-30 disabled:cursor-default"
        >{nextLabel}</button>
      </nav>

      {/* Keyboard hint */}
      <div className="fixed bottom-[72px] right-6 text-[12px] text-muted flex gap-1.5 items-center">
        <span className="bg-surface border-[1.5px] border-border rounded px-2 py-0.5 font-mono shadow-sm">←</span>
        <span className="bg-surface border-[1.5px] border-border rounded px-2 py-0.5 font-mono shadow-sm">→</span>
        <span>để điều hướng</span>
      </div>
    </div>
  )
}
