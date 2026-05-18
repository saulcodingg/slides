import type { ReactNode } from 'react'

export type TerminalLineType = 'prompt' | 'out' | 'info' | 'warn' | 'success' | 'blank'

export interface TerminalLine {
  type: TerminalLineType
  text?: string
}

export interface CoverSlideData {
  type: 'cover'
  badge: string
  title: string
  titleAccent: string
  subtitle: string
}

export interface CmdSlideData {
  type: 'cmd'
  number: ReactNode
  label: string
  command: string
  description: ReactNode
  terminalLines?: TerminalLine[]
  terminalCustom?: ReactNode
  terminalLabel?: string
  tip?: ReactNode
  tipIcon?: string
  tags?: string[]
}

export interface SummaryCard {
  cmd: string
  desc: string
}

export interface SummarySlideData {
  type: 'summary'
  title: string
  titleAccent: string
  subtitle: string
  cards: SummaryCard[]
}

export type SlideData = CoverSlideData | CmdSlideData | SummarySlideData
