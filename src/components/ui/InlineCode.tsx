interface Props { children: string }

export function C({ children }: Props) {
  return (
    <code className="font-mono text-[17px] bg-[rgba(26,108,240,0.08)] text-accent px-1.5 py-px rounded">
      {children}
    </code>
  )
}
