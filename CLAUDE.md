# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A collection of self-contained HTML slide decks about Claude Code CLI, styled in Vietnamese. No build system, framework, or external dependencies — each file opens directly in a browser.

## Creating a New Slide Deck

**Always start from `_template.html`** — copy it, rename it, then fill in content. Never recreate the CSS/JS from scratch. The template contains all components and the complete design system.

```
_template.html  →  copy  →  2_your_topic.html
```

Only two things need changing in every new deck:
1. `<title>` tag
2. `#brand-bar .brand-title` subtitle text
3. Slide content inside `#slides`

## Design System

**Colors** (CSS variables in `_template.html`):
| Token | Value | Use |
|---|---|---|
| `--accent` | `#1a6cf0` | Blue — primary (Saul logo color) |
| `--accent2` | `#3b8ef7` | Blue light — gradients, hover |
| `--accent-orange` | `#d97706` | Orange — Claude Code brand |
| `--accent-orange2` | `#f59e0b` | Orange light — progress bar end |
| `--bg` | `#f0f4f8` | Page background |
| `--surface` | `#ffffff` | Cards, nav, brand bar |
| `--code-bg` | `#1a2236` | Terminal background (keep dark) |
| `--text` | `#0f172a` | Body text |
| `--muted` | `#5a6a82` | Secondary text, descriptions |

**Rule:** terminal blocks always stay dark (`--code-bg`) for contrast against the light page.

## Component Reference

All components are demonstrated with working HTML in `_template.html`. Read that file when building a new slide — do not reconstruct CSS from memory.

### Brand bar
Always present at the top. Logo is `logo_saul_coding.jpg` (same directory). Change `.brand-title` text only.

### `.slide-cover`
Cover slide with large logo, badge pill, `<h1>` (use `<span>` for blue accent on one word), divider line, and subtitle `<p>`. Always the first slide (`data-index="0"`, class `active`).

### `.slide-cmd`
The main repeatable slide type for explaining a command:
- `.cmd-header` → `.cmd-number` (integer) + `.cmd-title` (label) + `.cmd-name > code` (the command)
- `.cmd-desc` — description paragraph; wrap inline commands in `<code>`
- `.terminal` — terminal block (see below)
- `.tip-box` *(optional)* — amber-tinted insight box with `.icon` emoji + text
- `.tags` + `.tag` *(optional)* — monospace pill list of flags/keywords

### `.terminal`
Dark code block. Structure:
```html
<div class="terminal">
  <div class="terminal-bar">
    <span class="dot dot-red"></span>
    <span class="dot dot-yellow"></span>
    <span class="dot dot-green"></span>
    <span class="terminal-label">terminal</span>
  </div>
  <div class="terminal-body">
    <div class="line-prompt">command here</div>   <!-- prefixes $ in green -->
    <div class="line-info">blue output</div>
    <div class="line-out">grey output</div>
    <div class="line-warn">yellow warning</div>
    <div class="line-success">green success</div>
  </div>
</div>
```
Use `style="color:#4ade80"` directly on `.line-out` for inline success coloring when needed.

### `.slide-two-col`
Two-column layout for comparison or paired content:
- `.two-col-header` → `<h2>` + `<p>`
- `.two-col-grid` (CSS grid, 2 columns) → holds `.info-card` or `.terminal`
- Span a terminal full-width: `style="grid-column: 1 / -1"`

### `.info-card`
White card with `.card-title` (blue uppercase label) + `<p>` or `<ul>`.

### `.slide-summary`
Final recap slide. `.summary-grid` is a 4-column grid of `.summary-card` (`.card-cmd` + `.card-desc`). Add/remove cards freely — grid wraps automatically.

## Navigation JS

The JS at the bottom of every file is identical — copy as-is from `_template.html`. It reads `slides.length` dynamically so the only thing to keep correct is `data-index` attributes on each `<section class="slide">` (must be sequential starting from 0).

## File Naming Convention

```
1_common_commands.html   ← existing
2_<topic>.html
3_<topic>.html
_template.html           ← never rename or use directly for content
```
