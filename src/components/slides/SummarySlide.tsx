import type { SummarySlideData } from '@/types/slides'

export default function SummarySlide({ title, titleAccent, subtitle, cards }: SummarySlideData) {
  return (
    <div className="text-center max-w-[820px] w-full mx-auto">
      <h2 className="text-[clamp(32px,5vw,48px)] font-extrabold mb-2 text-[#0f172a]">
        {title} <span className="text-accent">{titleAccent}</span>
      </h2>
      <p className="text-[18px] text-muted mb-7">{subtitle}</p>
      <div className="grid grid-cols-4 gap-3 w-full">
        {cards.map((card) => (
          <div
            key={card.cmd}
            className="bg-surface border-[1.5px] border-border rounded-2xl p-[18px_12px] text-center shadow-[0_2px_8px_rgba(26,108,240,0.07)] transition-all duration-200 hover:border-accent hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(26,108,240,0.15)]"
          >
            <div className="font-mono text-[16px] text-accent font-bold mb-1.5">{card.cmd}</div>
            <div className="text-[14px] text-muted leading-[1.5]">{card.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
