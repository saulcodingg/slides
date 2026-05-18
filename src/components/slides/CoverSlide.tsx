import type { CoverSlideData } from '@/types/slides'

export default function CoverSlide({ badge, title, titleAccent, subtitle }: CoverSlideData) {
  return (
    <div className="text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo_saul_coding.jpg"
        alt="Saul Coding"
        className="w-24 h-24 rounded-full object-cover mb-5 shadow-[0_8px_32px_rgba(26,108,240,0.20)] border-[3px] border-[rgba(26,108,240,0.15)] inline-block"
      />
      <div className="inline-flex items-center gap-1.5 bg-gradient-to-br from-accent to-accent-2 text-white text-[14px] font-bold tracking-[2px] uppercase px-[18px] py-[6px] rounded-full mb-6 shadow-[0_4px_12px_rgba(26,108,240,0.25)]">
        {badge}
      </div>
      <h1 className="text-[clamp(38px,5.5vw,64px)] font-extrabold leading-[1.15] mb-4 text-[#0f172a]">
        {title}<br /><span className="text-accent">{titleAccent}</span>
      </h1>
      <div className="w-12 h-[3px] bg-gradient-to-r from-accent to-accent-orange-2 rounded-full mx-auto my-5" />
      <p className="text-[20px] text-muted max-w-[520px] leading-[1.6] mx-auto">{subtitle}</p>
    </div>
  )
}
