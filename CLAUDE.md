# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install      # cài dependencies lần đầu
npm run dev      # dev server tại http://localhost:3000
npm run build    # production build
npm run lint     # ESLint check
```

## Architecture

Next.js 14 (App Router) + Tailwind CSS 3 + TypeScript. Mỗi slide deck là một route riêng.

```
src/
  app/
    globals.css          # Tailwind base + animation classes (.slide-base, .progress-gradient, .line-prompt)
    layout.tsx           # Root layout
    page.tsx             # Deck đầu tiên (common-commands), client component
  components/
    SlideShow.tsx        # ← Client component: navigation state, keyboard events, progress bar
    BrandBar.tsx         # Top bar với logo + subtitle
    slides/
      CoverSlide.tsx     # Slide bìa với logo lớn
      CmdSlide.tsx       # Slide lệnh (số thứ tự + mô tả + terminal + tip + tags)
      SummarySlide.tsx   # Slide tổng kết dạng grid
    ui/
      Terminal.tsx       # Dark terminal block — nhận lines[] HOẶC children (JSX tùy chỉnh)
      TipBox.tsx         # Hộp tip màu xanh với icon emoji
      Tags.tsx           # List pill tags
      InlineCode.tsx     # <C>text</C> — inline code trong description/tip
  data/
    common-commands.tsx  # Dữ liệu 10 slides của deck đầu tiên
  types/
    slides.ts            # SlideData, CmdSlideData, TerminalLine, v.v.
public/
  logo_saul_coding.jpg   # Logo — cần copy file gốc vào đây khi tạo project mới
```

## Design Tokens (tailwind.config.ts)

| Token Tailwind | Giá trị | Dùng cho |
|---|---|---|
| `accent` | `#1a6cf0` | Blue chính (màu logo) |
| `accent-2` | `#3b8ef7` | Blue nhạt — gradient |
| `accent-orange` | `#d97706` | Cam Claude Code |
| `accent-orange-2` | `#f59e0b` | Cam nhạt — progress bar end |
| `bg` | `#f0f4f8` | Nền trang |
| `surface` | `#ffffff` | Card, nav, brand bar |
| `border` | `#dde3ed` | Viền |
| `muted` | `#5a6a82` | Text phụ |
| `code-bg` | `#1a2236` | Nền terminal — **luôn giữ tối** |

## Tạo slide deck mới

1. Tạo `src/data/<tên-deck>.tsx` — copy structure từ `common-commands.tsx`
2. Tạo `src/app/<tên-deck>/page.tsx`:
```tsx
'use client'
import SlideShow from '@/components/SlideShow'
import { slides, subtitle } from '@/data/<tên-deck>'
export default function Page() {
  return <SlideShow slides={slides} subtitle={subtitle} />
}
```
3. Viết dữ liệu slides trong data file.

## Slide types

### `CoverSlideData`
```ts
{ type: 'cover', badge, title, titleAccent, subtitle }
```

### `CmdSlideData`
```ts
{
  type: 'cmd', number, label, command,
  description: ReactNode,          // dùng <C>text</C> cho inline code
  terminalLines?: TerminalLine[],  // dòng structured
  terminalCustom?: ReactNode,      // JSX tùy chỉnh — dùng khi cần layout đặc biệt
  terminalLabel?: string,
  tip?: ReactNode, tipIcon?: string,
  tags?: string[],
}
```

### `TerminalLine` types
| type | màu | dùng cho |
|---|---|---|
| `prompt` | trắng + `$` xanh | lệnh người dùng gõ |
| `out` | xám | output thường |
| `info` | xanh | thông báo / progress |
| `warn` | vàng | cảnh báo |
| `success` | xanh lá | thành công |
| `blank` | — | dòng trống (`<br>`) |

### `SummarySlideData`
```ts
{ type: 'summary', title, titleAccent, subtitle, cards: { cmd, desc }[] }
```
Grid tự động 4 cột, thêm card thoải mái.
