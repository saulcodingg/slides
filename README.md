# Saul Coding – Slides

Bộ slide thuyết trình về Claude Code CLI, xây dựng bằng Next.js 14 + Tailwind CSS + TypeScript.

## Cài đặt & Chạy

```bash
npm install
npm run dev      # http://localhost:3000
```

## Điều hướng slide

| Thao tác | Hành động |
|---|---|
| `→` hoặc `↓` | Slide tiếp theo |
| `←` hoặc `↑` | Slide trước |
| Click nút nav | Tiếp / Trước |

## Thêm slide deck mới

**1. Tạo data file** `src/data/<tên-deck>.tsx`:

```tsx
import type { SlideData } from '@/types/slides'
import { C } from '@/components/ui/InlineCode'

export const subtitle = 'Mô tả ngắn hiển thị trên brand bar'

export const slides: SlideData[] = [
  {
    type: 'cover',
    badge: 'Claude Code CLI',
    title: 'Tiêu Đề',
    titleAccent: 'Phụ Đề',
    subtitle: 'Mô tả nội dung deck.',
  },
  {
    type: 'cmd',
    number: 1,
    label: 'Nhãn lệnh',
    command: 'ten-lenh',
    description: <>Mô tả lệnh, có thể dùng <C>inline code</C> như này.</>,
    terminalLines: [
      { type: 'prompt',  text: 'ten-lenh' },
      { type: 'success', text: '✓  Thành công' },
    ],
    tip: <>Nội dung tip với <strong>từ quan trọng</strong>.</>,
    tipIcon: '💡',
    tags: ['--flag-one', '--flag-two'],
  },
  {
    type: 'summary',
    title: 'Tổng Kết',
    titleAccent: 'N Lệnh',
    subtitle: 'Mô tả tổng kết.',
    cards: [
      { cmd: 'ten-lenh', desc: 'Mô tả ngắn' },
    ],
  },
]
```

**2. Tạo page** `src/app/<tên-deck>/page.tsx`:

```tsx
'use client'
import SlideShow from '@/components/SlideShow'
import { slides, subtitle } from '@/data/<tên-deck>'

export default function Page() {
  return <SlideShow slides={slides} subtitle={subtitle} />
}
```

Deck mới sẽ có mặt tại `http://localhost:3000/<tên-deck>`.

## Cấu trúc project

```
src/
  app/                    # Next.js App Router
  components/
    SlideShow.tsx         # Navigation wrapper (client component)
    BrandBar.tsx          # Top bar
    slides/               # CoverSlide, CmdSlide, SummarySlide
    ui/                   # Terminal, TipBox, Tags, InlineCode
  data/                   # Dữ liệu từng slide deck
  types/slides.ts         # TypeScript interfaces
public/
  logo_saul_coding.jpg    # Logo
```

## Terminal line types

| type | Màu | Dùng cho |
|---|---|---|
| `prompt` | trắng + `$` xanh lá | Lệnh gõ vào |
| `out` | xám | Output thường |
| `info` | xanh dương | Thông báo / progress |
| `warn` | vàng | Cảnh báo |
| `success` | xanh lá | Thành công |
| `blank` | — | Dòng trống |

Slide phức tạp có thể dùng `terminalCustom: ReactNode` thay cho `terminalLines`.
