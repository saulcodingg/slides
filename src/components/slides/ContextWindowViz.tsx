'use client'

import { useState } from 'react'

const MAX_MSGS = 14
const WINDOW_SIZE = 6

const TOKEN_EXAMPLES = [
  { text: '"Hello"',            tokens: '1 token'    },
  { text: '"Xin chào bạn"',     tokens: '~5 tokens'  },
  { text: 'const x = 1',        tokens: '~5 tokens'  },
  { text: '100 từ tiếng Việt',  tokens: '~250 tokens'},
]

export default function ContextWindowViz() {
  const [msgCount, setMsgCount] = useState(4)

  const forgotten   = Math.max(0, msgCount - WINDOW_SIZE)
  const inWindow    = Math.min(msgCount, WINDOW_SIZE)

  const systemPct = 2
  const convPct   = Math.round((msgCount / MAX_MSGS) * 63)
  const filesPct  = Math.round((msgCount / MAX_MSGS) * 18)
  const totalPct  = Math.min(systemPct + convPct + filesPct, 100)
  const freePct   = Math.max(0, 100 - totalPct)

  const isWarn = totalPct >= 70
  const isFull = totalPct >= 90

  const statusColor = isFull ? '#f87171' : isWarn ? '#fbbf24' : '#4ade80'
  const statusText  = isFull ? '🔴 Đầy! Dùng /compact' : isWarn ? '⚠️ Gần đầy' : '✓ Ổn'

  return (
    <div className="space-y-4 text-[13px]">

      {/* ── 1. Fill bar ── */}
      <div>
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-[#5a6a82]">Context window đang dùng</span>
          <span className="font-bold transition-colors" style={{ color: statusColor }}>
            {totalPct}% — {statusText}
          </span>
        </div>
        <div className="h-5 bg-[#0d1525] rounded-full overflow-hidden border border-[#2d3748] flex">
          <div className="h-full bg-[#3b8ef7] transition-all duration-500" style={{ width: `${systemPct}%` }} />
          <div className="h-full bg-[#d97706] transition-all duration-500" style={{ width: `${convPct}%` }} />
          <div className="h-full bg-[#4ade80] transition-all duration-500" style={{ width: `${filesPct}%` }} />
          <div className="h-full transition-all duration-500" style={{ width: `${freePct}%`, background: '#131c2e' }} />
        </div>
        <div className="flex gap-4 mt-1.5 text-[11px] text-[#8899b0]">
          <span><span className="text-[#3b8ef7]">■</span> System {systemPct}%</span>
          <span><span className="text-[#d97706]">■</span> Hội thoại {convPct}%</span>
          <span><span className="text-[#4ade80]">■</span> Files {filesPct}%</span>
          <span><span style={{ color: '#1e2a3a' }}>■</span> Còn trống {freePct}%</span>
        </div>
      </div>

      {/* ── 2. Sliding window ── */}
      <div>
        <div className="text-[#5a6a82] mb-2">
          Cửa sổ trượt — Claude chỉ thấy <span className="text-[#3b8ef7]">{inWindow} tin nhắn gần nhất</span>
          {forgotten > 0 && <span className="text-[#f87171] ml-1">({forgotten} đã bị quên)</span>}
        </div>

        <div className="flex items-center gap-1 flex-wrap">
          {/* Forgotten messages */}
          {Array.from({ length: Math.min(forgotten, 5) }, (_, i) => (
            <div key={`f-${i}`}
              className="px-2 py-0.5 rounded text-[11px] border transition-all duration-300"
              style={{ background: '#0d1525', color: '#1e2a3a', borderColor: '#1a2236' }}
            >
              {i % 2 === 0 ? '👤' : '🤖'}
            </div>
          ))}
          {forgotten > 5 && (
            <span className="text-[11px] text-[#2d3748] px-1">+{forgotten - 5} nữa</span>
          )}

          {forgotten > 0 && (
            <div className="flex items-center gap-0.5 mx-1 text-[#f87171] text-[11px]">
              <span>←</span><span>bị quên</span>
            </div>
          )}

          {/* Window bracket + messages in context */}
          {msgCount > 0 && (
            <>
              <span className="text-[#3b8ef7] text-[16px] leading-none">⌐</span>
              {Array.from({ length: inWindow }, (_, i) => {
                const idx = forgotten + i
                const isUser = idx % 2 === 0
                return (
                  <div key={`w-${i}`}
                    className="px-2 py-0.5 rounded text-[11px] border transition-all duration-300"
                    style={{
                      background: isUser ? '#1a3461' : '#1f2937',
                      color:      isUser ? '#93c5fd' : '#9ca3af',
                      borderColor: isUser ? '#2d5491' : '#374151',
                    }}
                  >
                    {isUser ? '👤' : '🤖'} {idx + 1}
                  </div>
                )
              })}
              <span className="text-[#3b8ef7] text-[16px] leading-none">¬</span>
              <span className="text-[#3b8ef7] text-[11px] ml-0.5">context window</span>
            </>
          )}
        </div>
      </div>

      {/* ── 3. Slider ── */}
      <div className="flex items-center gap-3">
        <span className="text-[#5a6a82] flex-shrink-0 text-[12px]">Kéo để thêm tin nhắn:</span>
        <input
          type="range" min={1} max={MAX_MSGS} value={msgCount}
          onChange={(e) => setMsgCount(Number(e.target.value))}
          className="flex-1 cursor-pointer accent-[#1a6cf0]"
        />
        <span className="text-[#e2e8f0] flex-shrink-0 w-16 text-right text-[12px]">
          {msgCount} / {MAX_MSGS} msgs
        </span>
      </div>

      {/* ── 4. Token examples ── */}
      <div>
        <div className="text-[#5a6a82] mb-1.5 text-[12px]">
          Token ≈ ¾ từ tiếng Anh · ~1–2 ký tự tiếng Việt
          <span className="text-[#2d3748] ml-1">(số chính xác tuỳ model)</span>
        </div>
        <div className="flex gap-2 flex-wrap">
          {TOKEN_EXAMPLES.map(({ text, tokens }) => (
            <div key={text}
              className="flex items-center gap-1.5 rounded px-2 py-0.5 border"
              style={{ background: '#0d1525', borderColor: '#1e2736' }}
            >
              <span className="font-mono text-[#e2e8f0] text-[11px]">{text}</span>
              <span className="text-[#374151] text-[10px]">→</span>
              <span className="text-[#f59e0b] text-[11px] font-semibold">{tokens}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}
