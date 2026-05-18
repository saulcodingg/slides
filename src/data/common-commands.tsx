import type { SlideData } from '@/types/slides'
import { C } from '@/components/ui/InlineCode'

export const subtitle = 'Claude Code CLI · Hướng dẫn nhanh'

export const slides: SlideData[] = [
  // ── Slide 0: Cover ──────────────────────────────────────────────
  {
    type: 'cover',
    badge: 'Claude Code CLI',
    title: 'Các Lệnh',
    titleAccent: 'Thường Dùng',
    subtitle: '2 khái niệm nền tảng + 8 câu lệnh cốt lõi giúp bạn làm chủ Claude Code từ ngày đầu tiên.',
  },

  // ── Slide 1: Session ─────────────────────────────────────────────
  {
    type: 'cmd',
    number: '💬',
    label: 'Khái niệm',
    command: 'Session',
    description: <>
      Một <strong style={{ color: '#0f172a' }}>session</strong> là một cuộc hội thoại với Claude —
      giống như khi bạn mở một tab chat mới trên Claude.ai. Session bắt đầu khi bạn chạy <C>claude</C> và
      kết thúc khi bạn thoát. Trong cùng một session, Claude nhớ toàn bộ ngữ cảnh cuộc trò chuyện.
    </>,
    terminalCustom: (
      <div className="text-[15px] leading-[1.8]">
        <div className="text-[#5a6a82] mb-3">── So sánh với Claude.ai ────────────────────</div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <div className="text-[#60a5fa] mb-1">Claude.ai (Web / Desktop)</div>
            <div className="text-[#8899b0]">📌 Mở tab chat mới</div>
            <div className="text-[#8899b0]">💬 Nhắn tin qua lại</div>
            <div className="text-[#8899b0]">🧠 Claude nhớ ngữ cảnh</div>
            <div className="text-[#8899b0]">❌ Đóng tab → hết session</div>
          </div>
          <div>
            <div className="text-[#4ade80] mb-1">Claude Code (CLI)</div>
            <div className="text-[#e2e8f0] line-prompt">claude</div>
            <div className="text-[#8899b0] pl-4">Giao task, đọc/sửa file...</div>
            <div className="text-[#8899b0] pl-4">Claude nhớ ngữ cảnh</div>
            <div className="text-[#8899b0] pl-4">Ctrl+C → hết session</div>
          </div>
        </div>
      </div>
    ),
    tip: <>Một session = một "luồng làm việc". Khi chuyển sang task không liên quan, nên dùng <strong>/clear</strong> hoặc mở session mới để tránh nhiễu ngữ cảnh.</>,
    tipIcon: '💡',
  },

  // ── Slide 2: Context Window ───────────────────────────────────────
  {
    type: 'cmd',
    number: '🧠',
    label: 'Khái niệm',
    command: 'Context Window',
    description: <>
      <strong style={{ color: '#0f172a' }}>Context window</strong> là giới hạn "bộ nhớ làm việc" của Claude trong một session —
      tất cả những gì Claude có thể đọc và sử dụng để trả lời bạn.
      Đơn vị đo là <strong style={{ color: '#0f172a' }}>token</strong> (~¾ từ tiếng Anh hoặc ~1–2 ký tự tiếng Việt).
    </>,
    terminalCustom: (
      <div className="text-[15px] leading-[1.9] font-mono">
        <div className="text-[#5a6a82]">┌─── Context Window (200,000 tokens) ──────────────────┐</div>
        <div className="text-[#5a6a82]">│                                                      │</div>
        <div className="text-[#e2e8f0]">│  <span className="text-[#60a5fa]">📄 System prompt</span> <span className="text-[#5a6a82]">(CLAUDE.md)</span>    <span className="text-[#fbbf24]">~  2k tokens</span>  │</div>
        <div className="text-[#e2e8f0]">│  <span className="text-[#60a5fa]">💬 Lịch sử hội thoại</span>                <span className="text-[#fbbf24]">~ 80k tokens</span>  │</div>
        <div className="text-[#e2e8f0]">│  <span className="text-[#60a5fa]">📁 File đã đọc / tool results</span>       <span className="text-[#fbbf24]">~ 70k tokens</span>  │</div>
        <div className="text-[#5a6a82]">│                                                      │</div>
        <div className="text-[#e2e8f0]">│  <span className="text-[#4ade80]">✦ Còn trống</span>                         <span className="text-[#4ade80]">~ 48k tokens</span>  │</div>
        <div className="text-[#5a6a82]">└──────────────────────────────────────────────────────┘</div>
      </div>
    ),
    tip: <>Khi context window đầy, Claude bắt đầu "quên" thông tin cũ nhất. Dùng <strong>/compact</strong> để tóm tắt và giải phóng không gian, hoặc <strong>/clear</strong> để bắt đầu lại hoàn toàn.</>,
    tipIcon: '⚠️',
  },

  // ── Slide 3: claude ──────────────────────────────────────────────
  {
    type: 'cmd',
    number: 1,
    label: 'Khởi động',
    command: 'claude',
    description: <>
      Lệnh cơ bản nhất — mở Claude Code trong thư mục hiện tại và bắt đầu một phiên làm việc tương tác mới.
      Claude sẽ tự động đọc file <C>CLAUDE.md</C> và ngữ cảnh dự án.
    </>,
    terminalLines: [
      { type: 'prompt',  text: 'claude' },
      { type: 'info',    text: '✓  Loaded CLAUDE.md (project context)' },
      { type: 'info',    text: '✓  Detected: Node.js project' },
      { type: 'out',     text: 'Claude Code v1.x — type your request...' },
      { type: 'blank' },
      { type: 'prompt',  text: 'claude "Fix the login bug in auth.ts"' },
      { type: 'out',     text: 'Reading auth.ts... analyzing issue...' },
    ],
    tags: ['--print / -p', '--model', '--dangerously-skip-permissions'],
  },

  // ── Slide 2: /init ───────────────────────────────────────────────
  {
    type: 'cmd',
    number: 2,
    label: 'Khởi tạo dự án',
    command: '/init',
    description: <>
      Tạo file <C>CLAUDE.md</C> cho dự án — Claude sẽ khám phá codebase, hiểu cấu trúc, công nghệ
      và ghi lại hướng dẫn để các phiên sau không cần giải thích lại từ đầu.
    </>,
    terminalLines: [
      { type: 'prompt',  text: 'claude' },
      { type: 'out',     text: '> /init' },
      { type: 'info',    text: 'Scanning project structure...' },
      { type: 'info',    text: 'Detected: React + TypeScript + Vite' },
      { type: 'info',    text: 'Writing CLAUDE.md...' },
      { type: 'success', text: '✓  CLAUDE.md created successfully' },
    ],
    tip: <>Chạy <strong>/init</strong> một lần duy nhất khi bắt đầu dự án mới. Sau đó chỉnh sửa CLAUDE.md để thêm quy ước riêng của team.</>,
    tipIcon: '💡',
  },

  // ── Slide 3: /resume ─────────────────────────────────────────────
  {
    type: 'cmd',
    number: 3,
    label: 'Tiếp tục hội thoại',
    command: '/resume',
    description: <>
      Khi đang trong phiên Claude Code, dùng <C>/resume</C> để chọn và tiếp tục một hội thoại cũ từ danh sách.
      Hữu ích khi bạn đóng cửa sổ và muốn quay lại đúng ngữ cảnh.
    </>,
    terminalLines: [
      { type: 'out',     text: '> /resume' },
      { type: 'info',    text: 'Recent conversations:' },
      { type: 'out',     text: '  [1] 2026-05-18 10:32 — Fix auth bug in login flow' },
      { type: 'out',     text: '  [2] 2026-05-17 15:10 — Refactor API routes' },
      { type: 'out',     text: '  [3] 2026-05-16 09:45 — Add dark mode support' },
      { type: 'out',     text: '> Select: 1' },
      { type: 'success', text: '✓  Resumed conversation from 10:32' },
    ],
    tags: ['interactive picker', 'conversation history'],
  },

  // ── Slide 4: claude --resume ─────────────────────────────────────
  {
    type: 'cmd',
    number: 4,
    label: 'Mở lại từ terminal',
    command: 'claude --resume',
    description: <>
      Khởi động Claude Code và ngay lập tức tiếp tục hội thoại gần nhất — hoặc chọn từ danh sách
      bằng cờ <C>--resume [ID]</C>. Dùng khi chưa vào phiên nào.
    </>,
    terminalLines: [
      { type: 'prompt',  text: 'claude --resume' },
      { type: 'success', text: '✓  Resumed last conversation' },
      { type: 'out',     text: '  Context: Fix auth bug in login flow' },
      { type: 'blank' },
      { type: 'prompt',  text: 'claude --resume abc123' },
      { type: 'success', text: '✓  Resumed conversation abc123' },
    ],
    tip: <><strong>/resume</strong> dùng bên trong phiên đang chạy. <strong>claude --resume</strong> dùng từ terminal bên ngoài trước khi vào phiên.</>,
    tipIcon: '🔑',
  },

  // ── Slide 5: /rewind ─────────────────────────────────────────────
  {
    type: 'cmd',
    number: 5,
    label: 'Quay lại bước trước',
    command: '/rewind',
    description: <>
      Xóa một hoặc nhiều tin nhắn cuối khỏi ngữ cảnh hội thoại hiện tại — giống như "Ctrl+Z" cho Claude.
      Khi Claude đi sai hướng, <C>/rewind</C> giúp bạn thử lại mà không cần bắt đầu từ đầu.
    </>,
    terminalLines: [
      { type: 'out',     text: '> Refactor this entire module' },
      { type: 'out',     text: '  [Claude rewrites 500 lines — wrong approach]' },
      { type: 'blank' },
      { type: 'out',     text: '> /rewind' },
      { type: 'warn',    text: '↩  Removed last exchange from context' },
      { type: 'out',     text: '> Just rename the function, don\'t refactor' },
      { type: 'success', text: '✓  Done — renamed cleanly' },
    ],
    tags: ['undo last message', 'context correction'],
  },

  // ── Slide 6: /context & /compact ─────────────────────────────────
  {
    type: 'cmd',
    number: 6,
    label: 'Kiểm tra ngữ cảnh',
    command: '/context & compact',
    description: <>
      Hiển thị mức sử dụng context window hiện tại. Khi ngữ cảnh đầy, dùng <C>/compact</C> để
      Claude tóm tắt và giải phóng không gian mà không mất thông tin quan trọng.
    </>,
    terminalLines: [
      { type: 'out',     text: '> /context' },
      { type: 'info',    text: 'Context usage: ████████░░  78% (156k / 200k tokens)' },
      { type: 'warn',    text: '⚠  Context getting full — consider /compact' },
      { type: 'blank' },
      { type: 'out',     text: '> /compact' },
      { type: 'info',    text: 'Summarizing conversation...' },
      { type: 'success', text: '✓  Context reduced to 18% (36k tokens)' },
    ],
    tip: <>Khi context window đầy, Claude bắt đầu "quên" thông tin cũ. Hãy dùng <strong>/compact</strong> chủ động trước khi đạt 90%.</>,
    tipIcon: '📊',
  },

  // ── Slide 7: /clear ──────────────────────────────────────────────
  {
    type: 'cmd',
    number: 7,
    label: 'Xóa hội thoại',
    command: '/clear',
    description: <>
      Xóa toàn bộ lịch sử hội thoại hiện tại và bắt đầu lại với context window trống.
      Khác với <C>/compact</C> — <C>/clear</C> xóa hẳn, không giữ tóm tắt.
    </>,
    terminalLines: [
      { type: 'out',     text: '> /clear' },
      { type: 'warn',    text: '⚠  This will clear all conversation history' },
      { type: 'out',     text: '> Confirm? [y/N]: y' },
      { type: 'success', text: '✓  Conversation cleared — fresh start' },
      { type: 'info',    text: 'Context: 0 tokens used' },
    ],
    tip: <>Dùng <strong>/clear</strong> khi chuyển sang task hoàn toàn mới để Claude không bị "nhiễu" bởi ngữ cảnh cũ không liên quan.</>,
    tipIcon: '🧹',
  },

  // ── Slide 8: Shift + Tab ─────────────────────────────────────────
  {
    type: 'cmd',
    number: 8,
    label: 'Chuyển đổi chế độ',
    command: 'Shift + Tab',
    description: <>
      Nhấn <C>Shift + Tab</C> trong phiên để xoay vòng qua 3 chế độ làm việc.
      Mỗi chế độ thay đổi cách Claude xử lý và thực thi hành động.
    </>,
    terminalCustom: (
      <div className="text-[16px] leading-[1.9]">
        <div className="text-[#8899b0]">── Chế độ hiện tại ──────────────────────────</div>
        <br />
        <div className="text-[#e2e8f0]"><span className="text-[#4ade80]">●</span> Default &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— Hỏi xác nhận trước mỗi hành động</div>
        <div className="text-[#8899b0]"><span>○</span> Auto-accept &nbsp;— Tự động chấp nhận mọi thay đổi file</div>
        <div className="text-[#8899b0]"><span>○</span> Plan &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;— Chỉ lên kế hoạch, không thực thi</div>
        <br />
        <div className="text-[#fbbf24]">⇧ Tab  →  chuyển sang chế độ tiếp theo</div>
      </div>
    ),
    tip: <>Dùng <strong>Auto-accept</strong> khi tin tưởng Claude với task lớn. Dùng <strong>Plan</strong> để xem trước toàn bộ kế hoạch trước khi cho phép thực thi.</>,
    tipIcon: '⚡',
  },

  // ── Slide 9: Summary ─────────────────────────────────────────────
  {
    type: 'summary',
    title: 'Tổng Kết',
    titleAccent: '8 Lệnh',
    subtitle: 'Nắm vững những lệnh này, bạn sẽ làm chủ Claude Code từ ngày đầu tiên.',
    cards: [
      { cmd: 'claude',    desc: 'Khởi động phiên làm việc mới' },
      { cmd: '/init',     desc: 'Tạo CLAUDE.md cho dự án' },
      { cmd: '/resume',   desc: 'Tiếp tục hội thoại cũ (trong phiên)' },
      { cmd: '--resume',  desc: 'Mở lại từ terminal ngoài' },
      { cmd: '/rewind',   desc: 'Quay lại bước trước như Ctrl+Z' },
      { cmd: '/context',  desc: 'Xem mức dùng context window' },
      { cmd: '/compact',  desc: 'Tóm tắt để giải phóng context' },
      { cmd: '/clear',    desc: 'Xóa sạch, bắt đầu lại' },
      { cmd: '⇧ Tab',    desc: 'Đổi mode: Default / Auto / Plan' },
    ],
  },
]
