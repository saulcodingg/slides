import type { ReactNode } from 'react'
import type { TerminalLine } from '@/types/slides'

interface Props {
  lines?: TerminalLine[]
  children?: ReactNode
  label?: string
}

const lineStyles: Record<string, string> = {
  prompt: 'line-prompt text-[#e2e8f0]',
  out:    'text-[#8899b0] pl-4',
  info:   'text-[#60a5fa] pl-4',
  warn:   'text-[#fbbf24] pl-4',
  success:'text-[#4ade80] pl-4',
}

export default function Terminal({ lines, children, label = 'terminal' }: Props) {
  return (
    <div className="bg-code-bg border border-[#2d3748] rounded-xl overflow-hidden w-full shadow-[0_8px_32px_rgba(0,0,0,0.18)]">
      <div className="bg-[#212c3e] px-4 py-2.5 flex items-center gap-2 border-b border-[#2d3748]">
        <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
        <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
        <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
        <span className="ml-auto text-[12px] text-[#5a6a82] font-mono">{label}</span>
      </div>
      <div className="px-6 py-[18px] font-mono text-[16px] leading-[1.9] text-[#e2e8f0]">
        {children ?? lines?.map((line, i) =>
          line.type === 'blank'
            ? <br key={i} />
            : <div key={i} className={lineStyles[line.type]}>{line.text}</div>
        )}
      </div>
    </div>
  )
}
