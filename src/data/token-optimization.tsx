import type { SlideData } from '@/types/slides'
import { C } from '@/components/ui/InlineCode'

export const subtitle = 'Claude Code CLI · Tối Ưu Token'

export const slides: SlideData[] = [
  // ── Slide 0: Cover ──────────────────────────────────────────────
  {
    type: 'cover',
    badge: 'Claude Code CLI',
    title: 'Tối Ưu',
    titleAccent: 'Token',
    subtitle: '4 kỹ thuật giúp bạn kiểm soát chi phí và giữ Claude hoạt động hiệu quả hơn trong mọi phiên làm việc.',
  },

  // ── Slide 1: Statusline ──────────────────────────────────────────
  {
    type: 'cmd',
    number: 1,
    label: 'Theo Dõi Thời Gian Thực',
    command: 'Statusline',
    description: <>
      <strong style={{ color: '#0f172a' }}>Statusline</strong> hiển thị mức sử dụng context window ngay trên thanh trạng thái —
      giúp bạn nhìn thấy token đang tiêu thụ đến đâu trước khi Claude bắt đầu "quên" thông tin cũ.
      Bật bằng lệnh <C>/status</C> hoặc cấu hình trong settings.
    </>,
    terminalCustom: (
      <div className="text-[15px] leading-[1.8]">
        <div className="text-[#5a6a82] mb-3">── Statusline trong phiên làm việc ─────────</div>
        <div className="bg-[#0f1929] rounded p-3 mb-4 border border-[#1e3a5f]">
          <div className="flex items-center justify-between text-[13px]">
            <span className="text-[#60a5fa]">Claude Code</span>
            <span className="text-[#8899b0]">main  ·  src/auth.ts</span>
            <span className="text-[#fbbf24]">Context: 62% ████████░░░░░</span>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 text-[13px]">
          <div className="text-center">
            <div className="text-[#4ade80] font-bold">0–60%</div>
            <div className="text-[#8899b0]">Bình thường</div>
          </div>
          <div className="text-center">
            <div className="text-[#fbbf24] font-bold">60–85%</div>
            <div className="text-[#8899b0]">Cân nhắc /compact</div>
          </div>
          <div className="text-center">
            <div className="text-[#f87171] font-bold">85%+</div>
            <div className="text-[#8899b0]">Nên /compact ngay</div>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-[#1e3a5f] flex items-center gap-2 text-[13px]">
          <span className="text-[#5a6a82]">📖 Hướng dẫn &amp; code cài đặt:</span>
          <a
            href="https://code.claude.com/docs/en/statusline"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#60a5fa] hover:text-[#93c5fd] underline underline-offset-2 transition-colors"
          >
            code.claude.com/docs/en/statusline
          </a>
        </div>
      </div>
    ),
    tip: <>Đừng chờ đến khi Claude hành động lạ mới để ý. Statusline cho bạn kiểm soát chủ động — dùng <strong>/compact</strong> khi thấy vượt 70%.</>,
    tipIcon: '📊',
    tags: ['/status', '/compact', 'context window'],
  },

  // ── Slide 2: Model Selection ─────────────────────────────────────
  {
    type: 'cmd',
    number: 2,
    label: 'Chọn Đúng Model',
    command: 'Shift + Tab',
    description: <>
      Nhấn <C>Shift + Tab</C> để chuyển sang chế độ <strong style={{ color: '#0f172a' }}>Plan</strong> trước khi giao task lớn —
      Claude chỉ lên kế hoạch, không thực thi. Bạn xem xét phạm vi công việc và quyết định
      có cần dùng model mạnh hơn hay không, tránh tiêu token vào hướng sai.
    </>,
    terminalCustom: (
      <div className="text-[15px] leading-[1.8]">
        <div className="text-[#5a6a82] mb-3">── Chọn model theo độ phức tạp ─────────────</div>
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-[#4ade80] w-32 shrink-0">Haiku 4.5</span>
            <span className="text-[#8899b0]">Câu hỏi nhanh, giải thích code đơn giản</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#60a5fa] w-32 shrink-0">Sonnet 4.6</span>
            <span className="text-[#8899b0]">Task hàng ngày — refactor, debug, viết test</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-[#c084fc] w-32 shrink-0">Opus 4.7</span>
            <span className="text-[#8899b0]">Kiến trúc phức tạp, reasoning nhiều bước</span>
          </div>
        </div>
        <div className="mt-4 text-[#5a6a82]">── Đổi model từ terminal ────────────────────</div>
        <div className="text-[#e2e8f0] mt-1 line-prompt">claude --model claude-haiku-4-5</div>
      </div>
    ),
    tip: <>Dùng <strong>Plan mode</strong> (⇧ Tab) để ước lượng scope trước. Nếu task nhỏ, xuống Haiku tiết kiệm gấp 10× token so với Opus.</>,
    tipIcon: '⚡',
    tags: ['--model', 'plan mode', 'haiku / sonnet / opus'],
  },

  // ── Slide 3: @ References ────────────────────────────────────────
  {
    type: 'cmd',
    number: 3,
    label: 'Chỉ Định File Chính Xác',
    command: '@ Reference',
    description: <>
      Dùng <C>@filename</C> để chỉ Claude đọc đúng file cần thiết thay vì để Claude tự khám phá codebase.
      Mỗi file Claude tự đọc thêm đều tốn token — <C>@</C> giúp bạn kiểm soát chính xác ngữ cảnh nào được nạp vào.
    </>,
    terminalCustom: (
      <div className="text-[15px] leading-[1.8]">
        <div className="text-[#5a6a82] mb-3">── So sánh cách dùng ───────────────────────</div>
        <div className="space-y-3">
          <div>
            <div className="text-[#f87171] text-[13px] mb-1">✗ Để Claude tự tìm (tốn token)</div>
            <div className="text-[#e2e8f0] line-prompt">Fix the auth bug</div>
            <div className="text-[#8899b0] pl-4 text-[13px]">→ Claude đọc 12 files để tìm bug</div>
          </div>
          <div>
            <div className="text-[#4ade80] text-[13px] mb-1">✓ Chỉ định rõ (tiết kiệm token)</div>
            <div className="text-[#e2e8f0] line-prompt">Fix the auth bug in @src/auth/login.ts</div>
            <div className="text-[#8899b0] pl-4 text-[13px]">→ Claude chỉ đọc 1 file cần thiết</div>
          </div>
        </div>
        <div className="mt-3 text-[#5a6a82] text-[13px]">Hỗ trợ: @file.ts · @src/folder/ · @URL</div>
      </div>
    ),
    tip: <>Càng chính xác về file và function, Claude càng ít phải "mò". Đặt tên file rõ ràng, dùng <strong>@</strong> thường xuyên.</>,
    tipIcon: '🎯',
    tags: ['@file', '@folder', '@url'],
  },

  // ── Slide 4: LSP ─────────────────────────────────────────────────
  {
    type: 'cmd',
    number: 4,
    label: 'Chẩn Đoán Chính Xác',
    command: 'LSP Integration',
    description: <>
      <strong style={{ color: '#0f172a' }}>Language Server Protocol</strong> cho Claude biết chính xác lỗi nào, ở dòng nào —
      thay vì phải đọc toàn bộ file để suy đoán. Khi bật LSP, Claude nhận diagnostics trực tiếp từ IDE
      và chỉ tập trung vào đúng vùng code cần sửa.
    </>,
    terminalCustom: (
      <div className="text-[16px] leading-[1.9] font-mono">
        <div className="text-[#60a5fa] pl-4">LSP connected: Pylance (Python Language Server)</div>
        <br />
        <div className="text-[#8899b0] pl-4">&gt; Fix the Python errors</div>
        <div className="text-[#60a5fa] pl-4">Reading diagnostics from LSP...</div>
        <div className="text-[#fbbf24] pl-4">  ✗ auth.py:31 — Argument of type &quot;str&quot; cannot be assigned to &quot;User&quot;</div>
        <div className="text-[#fbbf24] pl-4">  ✗ auth.py:58 — &quot;id&quot; is not a known attribute of &quot;None&quot;</div>
        <div className="text-[#8899b0] pl-4">Fixing 2 errors at lines 31, 58...</div>
        <div className="text-[#4ade80] pl-4">✓  Fixed — 0 errors remaining</div>
        <div className="mt-4 pt-3 border-t border-[#1e3a5f] flex flex-col gap-1.5 text-[13px]">
          <div className="flex items-center gap-2">
            <span className="text-[#5a6a82]">📖 Đọc thêm về LSP:</span>
            <a
              href="https://code.claude.com/docs/en/discover-plugins#code-intelligence"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#60a5fa] hover:text-[#93c5fd] underline underline-offset-2 transition-colors"
            >
              code.claude.com/docs/en/discover-plugins#code-intelligence
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#5a6a82]">🔌 Hướng dẫn cài đặt:</span>
            <a
              href="https://claude.com/plugins#plugins"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#60a5fa] hover:text-[#93c5fd] underline underline-offset-2 transition-colors"
            >
              claude.com/plugins#plugins
            </a>
          </div>
        </div>
      </div>
    ),
    tip: <>Không có LSP, Claude có thể đọc 5–10 file để suy ra lỗi. Với LSP, chỉ cần 1 lần gọi diagnostics — tiết kiệm đáng kể token.</>,
    tipIcon: '🔬',
    tags: ['IDE extension', 'diagnostics', 'VS Code / JetBrains'],
  },

  // ── Slide 5: Summary ─────────────────────────────────────────────
  {
    type: 'summary',
    title: 'Tối Ưu',
    titleAccent: '4 Kỹ Thuật',
    subtitle: 'Áp dụng đồng thời 4 kỹ thuật này, bạn sẽ giảm đáng kể token tiêu thụ và giữ Claude tập trung hơn.',
    cards: [
      { cmd: 'Statusline',   desc: 'Theo dõi context window thời gian thực' },
      { cmd: '/compact',     desc: 'Tóm tắt chủ động trước khi đầy 85%' },
      { cmd: 'Shift + Tab',  desc: 'Plan mode — xem trước scope, chọn đúng model' },
      { cmd: '--model haiku', desc: 'Dùng model nhẹ cho task đơn giản' },
      { cmd: '@file',        desc: 'Chỉ định chính xác file cần đọc' },
      { cmd: 'LSP',          desc: 'Diagnostics trực tiếp, không đọc thừa file' },
    ],
  },
]
