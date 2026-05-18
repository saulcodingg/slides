import type { ReactNode } from 'react'

interface Props {
  icon?: string
  children: ReactNode
}

export default function TipBox({ icon = '💡', children }: Props) {
  return (
    <div className="mt-4 bg-[rgba(26,108,240,0.06)] border border-[rgba(26,108,240,0.18)] rounded-xl px-5 py-3.5 text-[16px] text-accent flex gap-2.5 items-start">
      <span className="text-[20px] flex-shrink-0">{icon}</span>
      <span>{children}</span>
    </div>
  )
}
