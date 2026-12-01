<div align="center">
  <img src="assets/logo.svg" width="72" height="72" alt="Agy Powertools Logo" />
  <h1>Agy Powertools (Codex Edition)</h1>
  <p><strong>Antigravity 2.0 enhancement plugin crafted to match the Codex desktop look and feel</strong></p>
  <p>Codex typography &amp; palette, unified live progress folding, horizontal action pills, 122×122 image previews &amp; 3 MiB HD uploads, telemetry, branching, multi-account &amp; no-TUN proxy</p>
  <!-- plugin-badges:start -->
  <p>
    <a href="https://github.com/BlueMiniFatFish/agy-powertools/releases"><img src="https://img.shields.io/github/v/release/BlueMiniFatFish/agy-powertools?label=Release&color=2563eb" height="20" alt="Release" /></a>
    <a href="https://github.com/WhiteBr1ck/agy-powertools/releases/tag/v2.19.4"><img src="https://img.shields.io/badge/Upstream-v2.19.4-64748b" height="20" alt="Upstream v2.19.4" /></a>
    <a href="https://github.com/BlueMiniFatFish/agy-powertools/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/BlueMiniFatFish/agy-powertools/ci.yml?label=CI" height="20" alt="CI" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/github/license/BlueMiniFatFish/agy-powertools?label=License&color=16a34a" height="20" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/Antigravity-2.35%2B-0f172a" height="20" alt="Antigravity 2.35+" />
    <img src="https://img.shields.io/badge/Node.js-%3E%3D22.13-339933" height="20" alt="Node.js >= 22.13" />
    <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux%20%7C%20WSL2-475569" height="20" alt="Platform" />
  </p>
  <!-- plugin-badges:end -->
  <p><a href="README.md">简体中文</a> | <a href="docs/README_ZH_TW.md">繁體中文</a> | <strong>English</strong> | <a href="docs/README_FR.md">Français</a> | <a href="docs/README_JA.md">日本語</a> | <a href="docs/README_KO.md">한국어</a> | <a href="docs/README_DE.md">Deutsch</a> | <a href="docs/README_ES.md">Español</a> | <a href="docs/README_RU.md">Русский</a> | <a href="docs/README_VI.md">Tiếng Việt</a> | <a href="docs/README_PT_BR.md">Português (BR)</a> | <a href="docs/README_TR.md">Türkçe</a></p>
  <p>
    <a href="#codex-experience-highlights">Codex Highlights</a> |
    <a href="#full-native-capabilities-retained">Native Features</a> |
    <a href="#installation">Installation</a> |
    <a href="#configuration">Configuration</a> |
    <a href="#changelog">Changelog</a>
  </p>
</div>

<p align="center">
  <img src="docs/images/codex-hero-compare.svg" alt="Codex-style typography before and after comparison" width="100%" />
</p>

> Built on top of [`WhiteBr1ck/agy-powertools`](https://github.com/WhiteBr1ck/agy-powertools) (MIT License). Attaches to Antigravity 2.0 via the local debugging interface and reads local session data in read-only mode without modifying client binaries or opening external web pages.

---

## Codex Experience Highlights

Built for an **out-of-the-box Codex desktop feel**, grouped cleanly into five visual and interactive pillars:

### 1. Conversation Typography & Palette
- **Authentic Codex visual scale**: Matches Codex dark/light canvases, flush `48rem` column alignment, airy `1.625` line height and spacing, borderless rounded user bubbles, soft inline code pills, dashed blue file links, and clean horizontal-rule tables.
- **Zero-config with auto-sync**: Works immediately with tuned built-in presets; silently syncs colors and font sizes from `~/.codex` when Codex is installed, and still lets you customize bubble tints anytime.

### 2. Live Progress Streaming, Auto-Fold & Concise Output
- **Unified across Knowledge Work and Software Engineering**: Removes the cramped `320px` scroll box while streaming stage updates in bright foreground and single-line muted tool summaries, hiding premature response action bars until work actually completes.
- **One-line completion fold**: Folds prior updates, wakeups, and subagent groups into a clean `Worked for …` line on completion, suppresses empty fold chevrons on hidden notices, and keeps approval prompts inline.
- **Global Codex output & localized tool-summary prompt**: With **Codex-style experience** enabled, automatically upgrades the dynamic `Stage updates` prompt section (without touching `~/.gemini/AGENTS.md`) to enforce conclusion-first brevity, restrained inline backticks, end-of-sentence `file://` links, and concise UI-language tool summaries, cleanly restoring the upstream rule when turned off.

<p align="center">
  <img src="docs/images/codex-progress-flow.svg" alt="Codex live progress streaming and collapsed completion comparison" width="100%" />
</p>

### 3. Horizontal Quote & Attach Action Pill
- **Unified across all three triggers**: Left-click text selection, selection right-click, and right-clicking chat files, folders, artifact cards, images, or the Files tree all present the crisp Codex segmented pill **Add to chat | Ask in side chat**, replacing the bulky vertical menu.

### 4. HD Image Uploads & Larger Composer Previews
- **Codex-sized attachment cards**: Pasted or attached images expand the composer cleanly with crisp `122×122` rounded thumbnails (`88×88` in Side Question) and hover remove buttons.
- **No more blurry 1 MiB downscaling**: Sends images up to 3 MiB losslessly at original resolution (adaptively compressing larger files near 3 MiB) and upgrades `10 KiB` thumbnails to `160 KiB` Retina clarity.

<p align="center">
  <img src="docs/images/codex-pill-media.svg" alt="Horizontal Codex action pill and 122x122 composer previews" width="100%" />
</p>

### 5. Minimal Two-Switch Section & Expanded Localization
- **Clutter-free top section**: Keeps only two clear switches at the top of Settings (**Codex-style experience** and **HD original images (≤ 3 MiB)**) with full instant rollback and zero mixing into upstream sections.
- **Completed 2.35+ translations**: Covers subagent controls, background tasks, timer notices, permission prompts, pinned chats, and image menu labels in Simplified/Traditional Chinese.

<p align="center">
  <img src="docs/images/codex-settings-clean.svg" alt="Minimal two-switch Codex Extensions settings card" width="100%" />
</p>

---

## Full Native Capabilities Retained

Includes every upstream `agy-powertools` telemetry, workflow, and system utility:

- **Context and speed telemetry**: Composer context ring (cache reuse, compactions, Orchestrator bars), speed dial (`tok/s`, TTFT, cost), and subagent stats.
- **Local usage & request dashboard**: `Powertools` sidebar page with 53-week heatmap, token/cost breakdown, per-request filtering, cache anomaly flags, and official API pricing lookup.
- **Full session branching & inline edit**: Fork full-history branches (including chats with subagents) or edit sent messages in place.
- **Multi-account & no-TUN proxy (off by default)**: OS keyring multi-account isolation with 5H/weekly quotas and per-app HTTP/SOCKS5 proxy flags.
- **SSH remote, WSL2 & titlebar popover**: Zero-server-install SSH telemetry, Windows WSL2 bridge support, and macOS cold-start auto-relaunch.

<details>
<summary><strong>Expand to view dashboard, multi-account, and telemetry previews</strong></summary>

<table>
  <tr>
    <th width="50%">Context, Speed &amp; Dual-Ring Quota</th>
    <th width="50%">Overview Progress, Quota &amp; Subagents</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-composer.png" alt="Context window, speed sparkline, and dual-ring quota" width="100%" />
      <p>Inspect context breakdown, recent throughput sparkline, and concentric 5h + weekly quota rings next to the model selector, with an optional perimeter quota halo.</p>
    </td>
    <td>
      <img src="docs/images/card-overview-panel.png" alt="Overview task progress, quota, and subagents" width="100%" />
      <p>Parses live step checklists with a 3D particle orb, 20-dot pill progress bar, collapsible quotas, narrow-window pin, and single-line subagent summaries.</p>
    </td>
  </tr>
  <tr>
    <th>Usage Overview (Dark)</th>
    <th>Multi-Account &amp; Quota Manager</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-dashboard-light.png" alt="Usage overview in light theme" width="100%" />
      <p>Defaults to the current weekly quota cycle, displaying request counts, tokens, cache hit rate, estimated cost, a 53-week heatmap, and model health.</p>
    </td>
    <td>
      <img src="docs/images/card-dashboard-dark.png" alt="Usage overview in dark theme" width="100%" />
      <p>Follows the client light and dark themes, comparing token share, cost share, cache hit rate, and speed across models.</p>
    </td>
  </tr>
  <tr>
    <th>Requests &amp; Cache Anomalies</th>
    <th>Multi-Account &amp; Quota Manager (Off by default)</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-requests.png" alt="Request events and cache anomalies" width="100%" />
      <p>Filter requests by account, device, model, conversation, and status, flagging short-interval cache drops and context compactions.</p>
    </td>
    <td>
      <img src="docs/images/card-accounts.png" alt="Multi-account switching and quota management" width="100%" />
      <p>Store and switch multiple Google accounts locally via OS native keyrings, with 5-hour and weekly quota views in one place.</p>
    </td>
  </tr>
  <tr>
    <th>Categorized Settings &amp; 12 Languages</th>
    <th>No-TUN Proxy &amp; Auto-Detect (Off by default)</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-settings.png" alt="Categorized settings and 12 UI languages" width="100%" />
      <p>Six categorized tabs with cross-category live search, 12 interface languages, local font and weight controls, compact layout, and user bubble tinting.</p>
    </td>
    <td>
      <img src="docs/images/card-proxy.png" alt="No-TUN application proxy with auto-detection" width="100%" />
      <p>Route only Antigravity through HTTP or SOCKS5 with one-click local proxy auto-detection, connectivity checks, Force HTTP/1.1, and in-app updates.</p>
    </td>
  </tr>
  <tr>
    <th colspan="2">Thinking Translation &amp; Composer Intent Prediction (Beta, off by default)</th>
  </tr>
  <tr>
    <td colspan="2">
      <img src="docs/images/card-ai-assist.png" alt="Bilingual thinking translation and Tab intent prediction" width="100%" />
      <p>Translates thinking blocks into your UI language (built-in free translation or custom AI models while keeping code blocks intact), and displays inline Tab follow-up suggestions in idle empty composers.</p>
    </td>
  </tr>
</table>

</details>

---

## Features

- **12 UI languages**: Supports Simplified/Traditional Chinese, English, French, Japanese, Korean, German, Spanish, Russian, Vietnamese, Brazilian Portuguese, and Turkish across menus, dialogs, settings, and Swarm panels while leaving chat text and code blocks untouched; supports hot-reloading `custom-i18n.json`.
- **Context, speed, and dual-ring quota**: Adds a context usage ring (category breakdown, step cache reuse, compaction count, and Orchestrator per-model bars), a speed dial (14-request throughput sparkline, TTFT, and estimated session cost), and an optional concentric `5h + Weekly` quota indicator next to the composer, with muted-gray and icon-only styles.
- **Local usage dashboard and multi-device sync**: Adds a `Powertools` sidebar page (and optional titlebar quick popover) combining Desktop and `agy` CLI usage, with a 53-week heatmap, compaction accounting, short-interval cache drop flags, one-click error copy, USD/CNY live exchange rates, and optional shared-folder or SSH multi-device aggregation (never syncing chat bodies).
- **Compact layout, stage updates, and full-text search**: Tightens line height and spacing while keeping your client font size; reports short progress updates during multi-step tool runs and folds them into the top duration header when finished; extends the native search picker to match message bodies, code blocks, and commands.
- **Session branching, inline editing, and input helpers**: Fork a new chat from any reply or menu with full history preserved (including subagent sessions); edit sent messages in place via the native composer; supports auto-attaching long pasted text as `.txt` (off by default), converting >20 MB drops to native file mentions, folder-drop project creation, and a dynamic file context menu with **Open with >** (`#L:C` jump).
- **Overview progress and taskbar unread badges**: Parses native step checklists in Overview with a 3D particle orb, 20-dot progress bar, collapsible quotas, narrow-window pinning, and single-line subagent stats; shows `(N)` unread counts in the window title when background chats finish.
- **Multi-account switching and no-TUN proxy (off by default)**: Isolates multiple Google accounts locally via Windows Credential Manager, macOS Keychain, or Linux Secret Service (with optional auto-switch on depletion); routes only Antigravity through HTTP/SOCKS5 with one-click proxy auto-detection, connectivity testing, and Force HTTP/1.1.
- **SSH remote and WSL2 support**: Reads remote session and dashboard telemetry in desktop `SSH` windows over local OpenSSH without installing anything on the server; handles Windows + WSL2 cross-system CDP bridging (NAT and Mirrored), credential isolation, and relaunches.
- **Experimental AI features (off by default)**: Includes **Subagents (Powertools)** (delegate local repository tasks via official MCP to local OpenAI Codex or custom provider models with per-conversation scoping, selection Quote chips, native collapsible tool groups, 4-protocol SSE streaming, automatic context compaction, docked side pane, full-screen workspace, and provider-native web search), Thinking translation (built-in login-free translation or custom AI streaming, bilingual view, optional step summary translation), auto-translate new conversation titles, composer `Tab` intent prediction, and multi-protocol custom providers (OpenAI, OpenAI Responses, Anthropic, Gemini over `http://` or `https://`).

---

## Useless Features (But Cool)

<p align="center">
  <img src="docs/images/card-border-beam.webp" alt="Working composer border beam preview" width="100%" />
</p>

<p align="center">
  <img src="docs/images/card-sidebar-beam.webp" alt="Sidebar running border beam preview" width="100%" />
</p>

- **Working composer border beam (off by default)**: Inspired by [border-beam-ios](https://github.com/ismnoiet/border-beam-ios), powered by a rounded-rectangle SDF WebGL shader. Animates around the composer while the agent is working and fades out to zero idle cost when finished, with 6 palettes (`Gemini`, `Aurora`, `Colorful`, `Neon`, `Accent`, `Quota`), a `0.25x - 2.0x` speed slider, and live preview.
- **Sidebar running border beam (off by default)**: Highlights active sidebar conversations with **Bottom sweep**, **Inner pulse**, or **Outer pulse** styles (switching to amber when waiting for approval), with independent palette selection, speed control, and live preview.

---

## Installation

> Requirements: Antigravity installed and started at least once. Uses local Node.js `>= 22.13` or falls back to Antigravity's bundled `agy-node`. No `npm install` or admin privileges needed.

### Option 1: Let an Agent install it (recommended)

Send this prompt to Antigravity or another local coding agent:

> Please install Agy Powertools (Codex Edition) from https://github.com/BlueMiniFatFish/agy-powertools . Read README_EN.md and docs/INSTALL_AGENT.md first, and run the unified installer provided by the project using local Node.js or Antigravity's bundled runtime. Keep all other plugins, account settings, and chat history intact, and do not force-close the running client. Verify the installed version afterward and remind me if a client restart is needed.

See [Agent installation guide](docs/INSTALL_AGENT.md) for details.

### Option 2: Command line

Download and extract the latest ZIP from [Releases](https://github.com/BlueMiniFatFish/agy-powertools/releases) (or clone this repository), then run:

```powershell
# Windows (PowerShell)
powershell -NoProfile -ExecutionPolicy Bypass -File .\install.ps1
```

```sh
# macOS / Linux / WSL2
sh ./install.sh
```

Reinstalling keeps your saved settings and does not force-close Antigravity. Restart Antigravity once you finish your current task; **Powertools** will appear in the left sidebar. On macOS, opening the original `Antigravity.app` automatically relaunches once with the debug flag when needed (or create a direct-launch app in `~/Applications` from Settings).

### Updates and uninstall

> [!IMPORTANT]
> **Upgrading from v2.17.3 or earlier**: Because `v2.18.0+` introduced a top-level `mcp_config.json`, older local updaters reject in-app hot updates. Copy and send the prompt below to your Agent for a one-time overwrite upgrade (keeps all settings, accounts, and chat history; see [#193](https://github.com/WhiteBr1ck/agy-powertools/issues/193)). Cross-version validation and banner dismissal are permanently fixed in `v2.19.1+`:
>
> ```text
> Please overwrite-upgrade Agy Powertools to the latest version from https://github.com/WhiteBr1ck/agy-powertools . Read README_EN.md and docs/INSTALL_AGENT.md first, run the unified installer without force-closing Antigravity, preserve all existing settings, accounts, and chats, verify the installed version, and remind me to restart.
> ```
>
> Prefer a manual upgrade? Run `install.ps1` / `install.sh` above to overwrite-install once.

- **In-app updates**: Go to **Powertools -> Settings -> About -> Check for updates** and click **Install update**. Packages are SHA-256 verified and roll back automatically if startup fails.
- **Uninstall**: Run `powershell -NoProfile -ExecutionPolicy Bypass -File .\uninstall.ps1` (Windows) or `sh ./uninstall.sh` (macOS / Linux / WSL2). Append `--keep-settings` to keep your preferences. Native chat history, accounts, and other plugins are untouched.

---

## Configuration

Every option applies live across the 6 categorized tabs in **Powertools -> Settings** with cross-category search, JSON export/import, and restore defaults.

<details>
<summary><strong>Expand all settings, environment variables, and paths</strong></summary>

### Codex Extensions (2 clean top-level switches)

| Setting | Default | Description |
| --- | --- | --- |
| Codex-style experience | On | Applies Codex typography and palette, live progress timeline, 122×122 composer previews, and horizontal action pills (auto-syncs `~/.codex` with built-in defaults), overriding Compact layout |
| HD original images (≤ 3 MiB) | On | Sends images up to 3 MiB losslessly at original dimensions (adaptively compresses larger files near 3 MiB) and upgrades thumbnails instead of 1 MiB downscaling |

### General

| Setting | Default | Description |
| --- | --- | --- |
| Enable Powertools | On | Master switch; pauses all UI enhancements while keeping saved settings |
| Language | System locale | Choose from 12 interface languages |
| Local font and weight | Client defaults | Search local fonts and set independent font weight (built-in terminal keeps client font) |
| Compact layout | On | Tightens line height (`1.4`), block spacing, and tool rows while keeping client font size |
| Tint user message bubbles | Off | Adds tint and border to user bubbles (Accent, 5 presets, custom color, `10%-100%` blend slider) |
| Custom CSS | Off | Saves local `custom.css` preserved across plugin updates with hot reload and one-click AI prompt helper |
| Titlebar quick overview | Off | Adds a top-right titlebar trigger to open the full 6-tab popover over your current chat |

### Motion & Sidebar

| Setting | Default | Description |
| --- | --- | --- |
| Working composer border beam | Off | WebGL border beam while working with 6 palettes, `0.25x - 2.0x` speed slider, and live preview |
| Composer quota halo | Off | Draws remaining quota around the composer card (selectable window and semantic/monochrome tone) |
| Sidebar running border beam | Off | Bottom sweep, Inner pulse, or Outer pulse on active sidebar chats (amber on approval wait) |
| Sidebar running conversations group | Off | Pins active chats, subagents, and approval alerts at the top of the sidebar; hides when idle |
| Conversations per project | `Default (6)` | Controls visible chats per project in the sidebar (`Default (6)`, `1-10`, or `Show all`) |
| Taskbar unread badge | On | Shows `(N)` unread count in the window and taskbar title when background chats finish |
| Persistent outline / Keep Overview | On | Keeps the turn navigation rail visible and preserves Overview panel state across chats |
| Pin Overview in narrow windows | Off | Keeps the right Overview panel docked in narrow windows (also toggleable via the Overview pin) |

### Stats & Chat

| Setting | Default | Description |
| --- | --- | --- |
| Cost basis / Token unit / Currency | Standard / `K/M/B` / `USD` | Switch standard/promo rates, international/Chinese units, and USD/CNY with live exchange rates |
| Context ring / Speed & statistics | On | Context breakdown ring and speed dial (with throughput sparkline), supporting muted and icon-only modes |
| Composer quota indicator | Off | Displays active model quota beside the context ring (`Auto`, `5h`, `Weekly`, or concentric `5h + Weekly`) |
| Task progress / Show quota in Overview | On / Off | 3D particle orb (individually toggleable), 20-dot bar, live step checklist, and collapsible quota section in Overview |
| Subagent stats / Turn duration / Footer | On / On / Off | Per-subagent telemetry, turn duration headers (click for tools), and optional reply footer stats |
| Stage updates / Parallel search & read | On / Off | Short progress updates folded on completion; optional guidance to batch file searches and reads |
| Full-text search in native picker | On | Searches message bodies, code blocks, and terminal commands inside the native search modal |
| Branching / Edit / File menu / SSH paste | On | Native fork, inline edit, dynamic Open With file menu (`#L:C`), and `ssh` command paste parsing |
| Auto-attach long pasted text | Off | Converts plain-text pastes above threshold (`1K-8K` chars) into private `.txt` attachments |
| Drop folders onto sidebar | On | Drag local folders onto the sidebar to create or open projects (optional auto-pin) |

### Accounts & Proxy

| Setting | Default | Description |
| --- | --- | --- |
| Enable multi-account switching | Off | Opt-in with risk notice; sidebar switcher, list/card views, and optional auto-switch on depletion |
| Application proxy (no TUN) | Off | HTTP / SOCKS5 / HTTPS proxy with one-click local auto-detection, connectivity check, and Force HTTP/1.1 |

### System

| Setting | Default | Description |
| --- | --- | --- |
| macOS auto-relaunch / Direct-launch app | On / Opt-in | Auto-relaunches once with debug flag on cold start, or generates a `~/Applications` launcher |
| Context target (Experimental) | `Default` | Choose `Default`, `256K`, `500K`, or `1M` (`Default` leaves native settings unchanged) |
| Multi-device usage sync | Off | Aggregates usage across devices via shared folder or SSH (no chat bodies) with privacy-safe export |
| Settings backup & reset | - | Export/import portable JSON settings (excluding proxy credentials and account secrets) or reset |
| Update channel | `Stable` | Switch between Stable and Beta pre-release channels in About without downgrading when returning to Stable |

### Advanced (Beta)

| Setting | Default | Description |
| --- | --- | --- |
| Thinking translation | Off | Translates thinking blocks via built-in free engine or custom AI model (translated-only or bilingual, optional step summary translation) |
| Auto-translate new conversation titles | Off | Translates auto-generated non-target-language titles of new conversations without touching history or user edits |
| Composer intent prediction | Off | Shows inline `Tab` follow-up suggestions in idle empty composers (requires a custom AI model) |
| Subagents (Powertools) | Off | Delegates local repository tasks via official MCP to local OpenAI Codex or custom providers with per-session isolation, selection quote chips, collapsible tool groups, 4-protocol SSE streaming, and auto-compaction |
| Custom providers & model selection | - | Manage OpenAI, OpenAI Responses, Anthropic, and Gemini providers (`http://` and `https://`) and assign models per task |

### Environment variables & paths

| Name / Path | Description |
| --- | --- |
| `ANTIGRAVITY_USER_DATA_DIR` | Custom Antigravity user-data directory for isolated profiles |
| `ANTIGRAVITY_CLI_DATA_DIR` | Custom `agy` CLI data directory (defaults to `~/.gemini/antigravity-cli`) |
| `ANTIGRAVITY_CDP_PORT_FILE` | Explicit path to `DevToolsActivePort` (also honors `AGY_BROWSER_ACTIVE_PORT_FILE`) |
| `~/.gemini/config/plugins/agy-powertools/` | Installed plugin files and runtime scripts |
| `~/.gemini/antigravity/plugin_data/agy-powertools/` | Saved settings, account metadata, quota samples, and pricing cache |

</details>

---

## Changelog

### v1.2.0 (Synced with upstream v2.16.4 - v2.19.4)
- **Full upstream `v2.16.4` - `v2.19.4` integration**:
  - Integrates all stable features and fixes from [`WhiteBr1ck/agy-powertools`](https://github.com/WhiteBr1ck/agy-powertools) `v2.16.4` through `v2.19.4`, including #62 snapshot-cached polling, macOS OAuth/cold-start fixes, 12 UI languages & custom i18n, local font/weight picker, custom CSS, 5h + weekly dual-ring quota, native step progress 3D orb, long paste collapse, >20 MB drop-to-mention, multi-device usage sync, Powertools external MCP subagents, Stable/Beta update channels, and `bundleHash` same-version hot reload.
- **Preserves all Codex Edition enhancements**:
  - Retains the isolated `Codex Extensions` section (`codexStyle` + `hdImages`), Codex typography/palette & sidebar restyling, stabilized progress folding & hook-row alignment, 122×122 composer previews & ≤ 3 MiB HD uploads, horizontal action pills, composer annotation pills, and right-click thinking effort picker, while scoping step-verb prefix translations to step containers so conversation titles stay untouched.

### v1.1.0 (Synced with upstream v2.16.0 - v2.16.3)
- **Deeper Codex desktop experience & guaranteed override**:
  - Integrates all updates from [`WhiteBr1ck/agy-powertools`](https://github.com/WhiteBr1ck/agy-powertools) `v2.16.0` through `v2.16.3` while guaranteeing that Codex typography, live progress streaming, horizontal quote/attach pills, and HD image uploads override upstream rules; turning off Codex Style cleanly falls back to upstream's new chat image context menu (attach, copy, save).
  - Restyles the left sidebar with Codex proportions and dark palette (#202020 canvas, 14px scale, #323232 borderless active pill while keeping native pinned chats and project folders), converts editor/selection quotes into compact composer-top pills and sent pill badges, adds right-click thinking effort switching on the model selector, auto-collapses finished work steps without mid-stream flicker, and refines code cards, hover action bars, shimmer timing, and hook rows.
- **Upstream `v2.16.0` - `v2.16.3` highlights integrated**:
  - Adds automatic update checking, in-app notifications, and optional same-major idle auto-install (#45) with a 12-hour TTL, immediate check after client upgrades, clickable sidebar badge, titlebar status dot, and bottom-right reminder card.
  - Adds the Overview 3D `ThinkingOrb` particle sphere, theme-adaptive delegated tooltips, standard vs. API promo pricing-basis toggle, final-answer-only Copy extraction, instant `/compact` checkpoint ring estimation, and chat inline image context actions.
  - Resolves long-chat stutter with O(1) turn caching and scroll deferral (#51), fixes post-restart initial turn inline edit (#58), completes Antigravity 2.35.1 Skills/Customizations/MCP i18n with diff exclusions (#55/#60), exposes copyable OAuth URLs (#56), syncs ToS state across account switches (#59), isolates SSH remote windows from local accounts (#49/#57), and switches Windows cold-start proxy relaunch to zero-AMSI temporary `.lnk` shortcuts (#53).

### v1.0.0 (Initial Release, synced with upstream v2.15.5)
- **Independent Codex Edition release (integrating all features from [`WhiteBr1ck/agy-powertools`](https://github.com/WhiteBr1ck/agy-powertools) `v2.15.5`)**:
  - **Conversation typography & palette**: Matches Codex light/dark canvases, flush `48rem` alignment, `1.625` line height and spacing, borderless user bubbles, soft inline code pills, dashed blue file links, and horizontal-rule tables (auto-adapts `~/.codex` when present or falls back seamlessly to built-in defaults).
  - **Live progress streaming & auto-fold**: Unifies Knowledge Work and Software Engineering stage streaming without the `320px` scroll box, hides premature action bars while working, folds completed steps into a clean `Worked for …` header, and suppresses empty chevrons on hidden notices.
  - **Horizontal quote & attach action pill**: Unifies text selection, selection right-click, and chat file/folder/artifact/image/Files tree right-click into Codex's **Add to chat | Ask in side chat** segmented pill, overriding the vertical menu.
  - **HD image uploads & 122×122 composer previews**: Expands the composer cleanly with `122×122` rounded thumbnails and hover remove badges, sends images up to 3 MiB losslessly, and boosts thumbnails to `160 KiB` Retina clarity.
  - **Minimal two-switch section & 2.35+ localization**: Consolidates all custom controls into two switches at the top of Settings and fills remaining subagent, background task, timer, approval, and icon glyph gaps.

<details>
<summary><strong>View upstream base release history (v2.10.0 - v2.15.5)</strong></summary>

### v2.15.5
- **macOS single-app launch with automatic cold-start relaunch**:
  - No longer creates a duplicate `~/Applications/Antigravity (Powertools).app` wrapper (automatically cleans up legacy wrappers on upgrade) so you simply open the original `/Applications/Antigravity.app`.
  - Automatically relaunches once with `--remote-debugging-port=0` on cold start when the debug port is absent (drops `osascript` to avoid macOS Automation permission prompts, guarded by per-session tracking, a 120s cooldown, and a 2-attempt circuit breaker).
  - Adds an opt-out **Auto-relaunch on cold start (macOS)** toggle in both **Powertools -> Settings** (macOS only) and the native **Plugins -> Powertools** side pane alongside the manual **Restart to Enable** button.

### v2.15.4
- **Fix long-conversation touch-scroll lag and Windows IME toolbar flicker (#37)**: Added dirty checks for `<html>` style properties, render-signature skipping for unchanged historical turns, WeakMap caching for completed responses and flex anchors, `[contenteditable]` / `[data-markdown-root]` observer filtering, touch-drag and IME composition mount deferral, and throttled pruning in `native-i18n.js`.
- **Fix streaming speed calculation (#36)**: Excludes TTFT for genuine streamed responses (`streamingMs >= 500ms` and `outputTokens >= 20`) while keeping whole-request fallback for short buffered tails, and adds a full hover breakdown (decode speed, end-to-end throughput, TTFT, streaming duration) in the Requests table.
- **Faster Overview loading with shimmer skeletons**: Decoupled local dashboard loading from slow remote quota RPCs and added equal-height shimmer skeletons for Overview and EventTable on initial load instead of flashing placeholder zeros.
- **Titlebar quick overview multiline status tooltip and dismissible first-time alert (#38, thanks `@Hi-Jiajun`)**: Explains active low-quota or pending-proxy alerts in a multiline hover tooltip and a dismissible callout with Got it / Don't remind (restorable in Settings).
- **Paste SSH connection commands (#33, thanks `@wangbingnan136`)**: Extracts `user@host:port` when pasting `ssh -p PORT user@host` into the native SSH Host input while discarding any appended password, toggled under Conversation enhancements.

### v2.15.3
- **Fix Windows "Open containing folder" falling back to Documents on paths with spaces**: Pass `/select,"<path>"` with `windowsVerbatimArguments: true` for all non-root Windows reveal calls (fixing both "Open containing folder" and "Open with > File Explorer", plus direct open for drive roots) without affecting macOS or Linux.

### v2.15.2
- **Working composer border beam (off by default; inspired by [border-beam-ios](https://github.com/ismnoiet/border-beam-ios))**:
  - Uses a lightweight rounded-rectangle SDF WebGL shader parameterized by perimeter arc length so the comet and soft inner glow glide at constant linear speed around any composer aspect ratio, fading out cleanly to zero idle CPU/GPU cost (with `prefers-reduced-motion` and SVG fallback support).
  - Seamlessly cross-fades with the Composer Quota Halo when both are enabled: the quota ring fades out completely while the working beam runs, then returns smoothly once the turn finishes.
  - Enable in **Powertools -> Settings -> Telemetry & progress** to choose from 6 curated palettes (`Gemini`, `Aurora`, `Colorful`, `Neon`, `Accent`, `Quota`) and toggle **Try preview** to test palettes live on any chat composer.

### v2.15.1
- **Titlebar quick overview popover (off by default; thanks `@Hi-Jiajun` for the concept and titlebar mount in #32)**: Enable **Titlebar quick overview** in **Powertools -> Settings -> Telemetry & progress** to add a `28x28` trigger next to top-right titlebar actions (with low-quota / pending-proxy indicator dot) that opens all 6 full panels right over your current conversation.
- **Streamlined single-row About card**: Combines project link, version pill, and a single morphing update button (check, inline spinner, up-to-date state with zero layout shift, and one-click install stages) into one compact card.

### v2.15.0
- **Full-text transcript search integrated directly into the native search modal (thanks `@wangbingnan136` for the search engine foundation in #24)**: Typing in the native Conversations picker now displays local and SSH message body, code block, and terminal command matches right inside the modal with scope pills, one-click copy, and direct turn jump (zero visual change when empty).
- **Dynamic "Open with >" submenu in the file context menu (with `#L:C` line jump)**: Auto-detects installed editors, IDEs, and terminals on Windows, macOS, and Linux without extra settings; fixes Windows percent-encoded drive colons (`file:///d%3A/...`) and hardens Windows `.cmd` spawning against shell metacharacters.
- **Multi-account quota refresh reliability and display accuracy (#28, thanks `@Hi-Jiajun`)**: Added request sequencing and `.db/-wal` incremental caching to prevent UI stalls and stale overwrites, unified active account live quota views, filtered untouched `100%` placeholder countdowns, and marked expired inactive estimates with `≈` alongside weekly risk cues.
- **UI polish and fixes**:
  - Added a `10%-100%` blend strength slider (up to solid fill with automatic text contrast) for user message bubble tinting (#27).
  - Fixed Overview Quota `5h 100%` wrapping on macOS (#25), merged native `Worked for` headers with Powertools turn durations to prevent duplicate rows (#29), and refined Chinese Side Question terminology.

### v2.14.3
- **Antigravity 2.35.0 compatibility**: Updated native popover content (`JC`) binding detection for Antigravity 2.35.0 while keeping backward compatibility with 2.34.0, restoring all native panels and popovers.
- **Expanded 2.35.0 localization**: Added translations for sentence-cased settings labels, updated descriptions, and menu actions (`Load older messages`, `Delete Permanently`, `Return to Inbox`).

### v2.14.2
- **Fixed multi-account in-place "Add account" reverting to the previous account after ~50 minutes and clobbering backup credentials (#22, #23, thanks `@Hi-Jiajun` for the investigation and PR)**:
  - Added cross-platform `id_token_email` ownership verification across Linux, macOS, Windows, and WSL2 credential vaults so mismatched credentials never overwrite another account's vault slot or pollute quota records (with graceful fallback for opaque non-JSON tokens).
  - Added `accounts.completeAdd` after in-place sign-in to set the `pendingSwitch` guard and trigger a clean relaunch when the account changes or tokens rotate (clearing stale `language_server` `TokenSource` instances, degrading cleanly to `manualRestartRequired` when relaunch is unavailable, and skipping relaunch on cancelled sign-ins).

### v2.14.1
- **Fixed Overview Task Progress showing Complete while subagents or background tasks are running**: Keeps yielded main turns active when child subagents or non-daemon background tasks (`notFullyIdle`) are still running, adds dedicated `Subagent running` and `Waiting for background tasks` phases (without flagging long-running daemon servers), matches `SYSTEM_MESSAGE` wakeup turns inside the active turn, and aligns unread badge and auto-switch checks.
- **Expanded Swarm panel localization**: Added missing empty-pane guidance, Hive legends, dynamic member/post/frame counts, task completion states, GIF export progress, and dynamic tooltip translations while preserving the `Swarm` entry label and post bodies.

### v2.14.0
- **Windows Antigravity + WSL2 backend support (#21, thanks `@Hopeless` for the design and testing)**:
  - Detects WSL2 and resolves Windows `%APPDATA%\Antigravity\DevToolsActivePort`; connects directly in Mirrored mode and falls back to a Windows `node.exe` / `agy-node.exe` TCP-over-stdio bridge in default NAT mode.
  - Adds `vault.probe()` with explicit error reporting; pairs atomic `0600` WSL2 token/scope files with isolated Windows Credential Manager backup slots (`agy-powertools:wsl:<distro>:account:<id>`).
  - Delegates `.lnk` maintenance and `Antigravity.exe` relaunch to Windows `powershell.exe` from WSL2, falls back to `manualRestartRequired` if relaunch fails after switching, and cleans up dead-PID runtime JSON files on startup.

### v2.13.9
- **Windows LAN NAS / SMB share support for file context menu**: Validates literal IPs or resolves hostnames via `dns.lookup` before touching SMB, allowing access only when every resolved IP is non-global (LAN IPs, NetBIOS names, split-DNS internal domains, Tailscale/VPN private IPs, `*.localhost`, and `wsl$`) while continuing to block public hosts; fixes quoting for UNC paths with spaces in `explorer.exe /select`.

### v2.13.8
- Mounted the composer quota halo directly on `.surface-composer-card` so it no longer outlines project/branch bars on New Chat.
- Added `Quota halo window` selector (`Auto (lower)`, `Weekly limit`, or `5-hour limit`).
- Fixed Markdown formatting in `Settings -> About -> Release notes`.

### v2.13.7
- Added opt-in Overview quota display and composer quota halo (#18), and made Overview `Task progress` and `Quota` collapsible.
- Added incremental checkpoint calibration for multi-device weekly quota estimates (#19).
- Removed Windows hidden PowerShell taskbar flashing calls to prevent AV false positives, and disabled the unused legacy `hooks.json` hook (#20).
- Added translations for sidebar project menus, permission approval dialogs, `Thought for Xs`, and `Step X of Y`.

#### Earlier releases (v2.10.0 - v2.13.6)

- **v2.13.6**: Streamlined Overview Task Progress with integrated live phase header, connected timeline, per-step durations, live timer, and Orchestrator tooltip translation.
- **v2.13.5**: Added opt-in User Message Bubble Tint, tightened Requests table columns, fixed `#` paths in `file://` links, and expanded 2.34.0 translations.
- **v2.13.4**: Defaulted Overview to Current weekly quota (#12), added OpenSSH remote window telemetry (#14), per-account quota isolation and filtering (#9, #11), attach files/images from context menu, Swarm iframe localization (#10), and split-pane/edit/polling fixes (#15).
- **v2.13.3**: Full-history branching for conversations with subagents, macOS native launcher icon and Dock guide (#7, #8), and 2.34.0 menu translations.
- **v2.13.2**: Cache hit rate metrics and short-interval cache anomaly detection (#6), Traditional Chinese (`zh-TW`), Orchestrator updates, and dynamic Claude pricing parsing.
- **v2.13.1**: Subagent context & telemetry, live execution phases in Task Progress, Today Overview range, and Aux Pane fallback updater.
- **v2.13.0**: Antigravity 2.34.0 compatibility, opt-in multi-account switching, opt-in no-TUN application proxy, inline edit suspension, and packaged README badge fix (#5).
- **v2.12.0 - v2.12.10**: In-app verified updater, component caching, inline message editing, taskbar unread badges, split context/speed popovers, file context menu (#2), sidebar project limits, and stability fixes (#1, #3, #4).
- **v2.10.0 - v2.11.0**: Antigravity 2.32.x support, paired token/cost donuts, and master switch.

</details>

---

## License & Links

- **License & Attribution**: [MIT License](LICENSE) (Codex Edition built on [`WhiteBr1ck/agy-powertools`](https://github.com/WhiteBr1ck/agy-powertools); custom date-range calendar adapted from HextaUI using `react-day-picker` and `date-fns`; see [lib/vendor/NOTICE.txt](lib/vendor/NOTICE.txt))
- **Issues**: [GitHub Issues](https://github.com/BlueMiniFatFish/agy-powertools/issues) (please include OS, Antigravity version, and plugin version)
- **Community**: [LINUX DO](https://linux.do/)
