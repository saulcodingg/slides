import type { CmdSlideData } from '@/types/slides'
import Terminal from '@/components/ui/Terminal'
import TipBox from '@/components/ui/TipBox'
import Tags from '@/components/ui/Tags'

export default function CmdSlide({
  number, label, command, description,
  terminalLines, terminalCustom, terminalLabel,
  tip, tipIcon, tags,
}: CmdSlideData) {
  return (
    <div className="w-full max-w-[860px] mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-accent to-accent-2 text-white font-extrabold text-[18px] flex items-center justify-center flex-shrink-0 shadow-[0_4px_12px_rgba(26,108,240,0.25)]">
          {number}
        </div>
        <div>
          <div className="text-[14px] text-muted uppercase tracking-[1.5px]">{label}</div>
          <div className="text-[clamp(28px,4vw,44px)] font-bold font-mono text-accent leading-tight">
            {command}
          </div>
        </div>
      </div>

      <p className="text-[19px] text-muted leading-[1.7] mb-5 max-w-[720px]">{description}</p>

      <Terminal lines={terminalLines} label={terminalLabel}>
        {terminalCustom}
      </Terminal>

      {tip && <TipBox icon={tipIcon}>{tip}</TipBox>}
      {tags && <Tags tags={tags} />}
    </div>
  )
}
