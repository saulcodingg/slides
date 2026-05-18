interface Props { subtitle: string }

export default function BrandBar({ subtitle }: Props) {
  return (
    <div className="flex items-center gap-2.5 px-6 py-2 bg-surface border-b border-border flex-shrink-0 shadow-[0_2px_8px_rgba(26,108,240,0.07)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo_saul_coding.jpg" alt="Saul Coding" className="w-8 h-8 rounded-full object-cover" />
      <span className="text-[13px] font-bold text-accent tracking-[0.5px]">Saul Coding</span>
      <div className="w-px h-4 bg-border mx-1" />
      <span className="text-[12px] text-muted">{subtitle}</span>
    </div>
  )
}
