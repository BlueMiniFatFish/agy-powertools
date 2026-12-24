<div align="center">
  <img src="assets/logo.svg" width="72" height="72" alt="Agy Powertools Logo" />
  <h1>Agy Powertools (Codex Edition)</h1>
  <p><strong>Antigravity 2.0 enhancement plugin crafted to match the Codex desktop look and feel</strong></p>
  <p>Codex typography &amp; palette, unified live progress folding, horizontal action pills, 122×122 image previews &amp; lossless HD/GIF uploads, telemetry, branching, multi-account &amp; no-TUN proxy</p>
  <!-- plugin-badges:start -->
  <p>
    <a href="https://github.com/BlueMiniFatFish/agy-powertools/releases"><img src="https://img.shields.io/github/v/release/BlueMiniFatFish/agy-powertools?label=Release&color=2563eb" height="20" alt="Release" /></a>
    <a href="https://github.com/WhiteBr1ck/agy-powertools/releases/tag/v2.20.21"><img src="https://img.shields.io/badge/Upstream-v2.20.21-64748b" height="20" alt="Upstream v2.20.21" /></a>
    <a href="https://github.com/BlueMiniFatFish/agy-powertools/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/BlueMiniFatFish/agy-powertools/ci.yml?label=CI" height="20" alt="CI" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/github/license/BlueMiniFatFish/agy-powertools?label=License&color=16a34a" height="20" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/Antigravity-2.33--2.43%2B-0f172a" height="20" alt="Antigravity 2.33-2.43+" />
    <img src="https://img.shields.io/badge/Node.js-%3E%3D22.13-339933" height="20" alt="Node.js >= 22.13" />
    <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20macOS%20%7C%20Linux%20%7C%20WSL2-475569" height="20" alt="Platform" />
  </p>
  <!-- plugin-badges:end -->
  <p><a href="README.md">简体中文</a> | <a href="docs/README_ZH_TW.md">繁體中文</a> | <strong>English</strong> | <a href="docs/README_FR.md">Français</a> | <a href="docs/README_JA.md">日本語</a> | <a href="docs/README_KO.md">한국어</a> | <a href="docs/README_DE.md">Deutsch</a> | <a href="docs/README_ES.md">Español</a> | <a href="docs/README_RU.md">Русский</a> | <a href="docs/README_VI.md">Tiếng Việt</a> | <a href="docs/README_PT_BR.md">Português (BR)</a> | <a href="docs/README_TR.md">Türkçe</a> | <a href="docs/README_TH.md">ไทย</a></p>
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

> Built on top of [`WhiteBr1ck/agy-powertools`](https://github.com/WhiteBr1ck/agy-powertools) (MIT License). Attaches to Antigravity 2.0 via the local debugging interface and reads local session databases and logs in read-only mode without modifying client binaries or opening external web pages.

---

## Codex Experience Highlights

Built for an **out-of-the-box Codex desktop feel**, grouped cleanly into five visual and interactive pillars:

### 1. Conversation Typography & Palette
- **Authentic Codex visual scale**: Matches Codex dark/light canvases, flush `48rem` column alignment, airy `1.625` line height and spacing, borderless rounded user bubbles, soft inline code pills, dashed blue file links, and clean horizontal-rule tables.
- **Zero-config with auto-sync**: Works immediately with tuned built-in presets; silently syncs colors and font sizes from `~/.codex` when Codex is installed, and still lets you customize bubble tints anytime.

### 2. Live Progress Streaming, Auto-Fold & Concise Output
- **Unified across Knowledge Work and Software Engineering**: Removes the cramped `320px` scroll box while streaming stage updates in bright foreground and single-line muted tool summaries, hiding premature response action bars until work actually completes; also matches Codex desktop shimmer brightness and bottom scroll clearance so long-task "Working / Thinking" status rows stay crisp and well above the composer fade zone.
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
    <th width="50%">Composer Indicators, Dual-Ring Quota &amp; Git Bar</th>
    <th width="50%">Overview Progress, Quota &amp; Subagents</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-composer.png" alt="Composer context, speed, quota popovers and Git bar" width="100%" />
      <p>Inspect context breakdown, recent speed and cache-hit dual curves, and 5-hour plus weekly quotas (with a 7-day pace marker in Beta) next to the composer, with an optional Git branch tray above the input (Beta).</p>
    </td>
    <td>
      <img src="docs/images/card-overview-panel.png" alt="Overview task progress, quota and subagents" width="100%" />
      <p>Displays live step progress bars, task checklists, tool call counts, active account quotas, and linked subagents inside the right Overview pane, with narrow-window pinning.</p>
    </td>
  </tr>
  <tr>
    <th>Usage Overview (Dark)</th>
    <th>Multi-Account &amp; Quota Manager</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-dashboard-light.png" alt="Usage overview in light theme" width="100%" />
      <p>Summarizes requests, tokens, cache hit rate, estimated cost, activity heatmap, and model health for the current weekly quota cycle, with account and source filters.</p>
    </td>
    <td>
      <img src="docs/images/card-dashboard-dark.png" alt="Usage overview in dark theme" width="100%" />
      <p>Follows the client light and dark themes automatically, comparing token share, cost share, cache hit rate, and time to first token across models.</p>
    </td>
  </tr>
  <tr>
    <th>Request Events &amp; Source Filters</th>
    <th>Multi-Account Switching, Countdowns &amp; Burn Curves (Off by default)</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-requests.png" alt="Request events and source filters" width="100%" />
      <p>Filter individual requests by account, source, model, conversation, and outcome, flagging short-interval cache drops, compactions, and actual response model routing (Beta).</p>
    </td>
    <td>
      <img src="docs/images/card-accounts.png" alt="Multi-account switching and quota burn curves" width="100%" />
      <p>Store and switch multiple Google accounts locally through OS keyrings, showing 5-hour and weekly quotas, reset countdowns, and local burn curves (Beta).</p>
    </td>
  </tr>
  <tr>
    <th>Categorized Settings, 13 Languages &amp; Custom Themes</th>
    <th>Account Options, No-TUN Proxy &amp; Update Controls</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-settings.png" alt="Categorized settings and custom CSS themes" width="100%" />
      <p>Six categorized tabs with cross-tab search, 13 UI languages, local fonts and weights, compact layout, user bubble tinting, and multi-theme custom CSS.</p>
    </td>
    <td>
      <img src="docs/images/card-proxy.png" alt="Account toggles and no-TUN proxy settings" width="100%" />
      <p>Route Antigravity through an HTTP or SOCKS5 proxy without system-wide TUN, with local proxy auto-detection, connectivity testing, and Windows direct-launch shortcuts.</p>
    </td>
  </tr>
  <tr>
    <th>Advanced AI &amp; External Subagents (Beta, off by default)</th>
    <th>Multi-Device Sync, WebDAV &amp; Update Channels</th>
  </tr>
  <tr>
    <td>
      <img src="docs/images/card-ai-assist.png" alt="Advanced AI features and multi-column model picker" width="100%" />
      <p>Includes thinking translation, automatic title translation, composer intent prediction, prompt enhancement, and MCP-based subagents backed by local Codex, Claude Code CLI, or custom models.</p>
    </td>
    <td>
      <img src="docs/images/card-channels.png" alt="System sync and update channel switch" width="100%" />
      <p>Aggregate usage across devices via a shared folder or SSH, sync non-secret settings over WebDAV (Beta), and switch between Stable and Beta update channels in About.</p>
    </td>
  </tr>
</table>

</details>

---

## Features

- **13 UI languages**: Supports Simplified and Traditional Chinese, English, French, Japanese, Korean, German, Spanish, Russian, Vietnamese, Brazilian Portuguese, Turkish, and Thai across menus, dialogs, settings, and Swarm panels without altering chat text or code blocks; supports hot-reloading `custom-i18n.json`.
- **Context, speed, and quota indicators**: Shows context category breakdown, cache reuse, and compaction counts next to the composer, alongside throughput and cache-hit dual curves, time to first token, and optional concentric `5h + Weekly` quota rings and perimeter halos.
- **Local usage dashboard and multi-device sync**: Adds a `Powertools` sidebar page (and optional titlebar quick popover) combining desktop and `agy` CLI usage, with 16 display currencies using live exchange rates and optional shared-folder or SSH aggregation across devices (chat bodies are never synced).
- **Layout, full-text search, and Overview**: Offers compact spacing, user message bubble tinting, local font controls, and custom CSS; extends native search to message bodies, code blocks, and terminal commands; renders task progress, subagent status, and quotas in Overview, plus taskbar unread counts when background chats finish.
- **Session actions and input helpers**: Fork a new chat from any reply, edit sent messages in place, export conversations to Markdown, open files in external editors with line jumps via **Open with >**, drag folders to create projects, convert local files over 20 MB to native mentions, and optionally turn long pasted text into `.txt` attachments.
- **Multi-account switching and no-TUN proxy (off by default)**: Isolates multiple Google accounts via Windows Credential Manager, macOS Keychain, or Linux Secret Service with optional auto-switch on depletion and a Gemini-only dual-window view; routes Antigravity over HTTP or SOCKS5 with local proxy detection, connectivity checks, and Force HTTP/1.1.
- **SSH remote and WSL2 support**: Reads remote sessions and usage telemetry in desktop SSH windows without installing anything on the server; handles Windows + WSL2 cross-system bridging, credential isolation, and relaunches.
- **Experimental AI features (off by default)**: Provides thinking translation (built-in login-free engine or custom AI model), automatic new-chat title translation, inline `Tab` intent prediction, 4-protocol custom providers (OpenAI, OpenAI Responses, Anthropic, Gemini), and MCP external subagents powered by local Codex or custom models.

---

## Stable vs Beta

Powertools maintains two release channels, **Stable** and **Beta**, sharing the same local settings and usage data.

| Item | Stable | Beta |
| --- | --- | --- |
| Version line | `v2.20.x` | `v2.21.0-beta.x` |
| Default channel | Active on fresh install | Opt-in via Settings |
| Release cadence | Steadier, focused on verified fixes and client compatibility | More frequent, introducing new features while they settle |
| Recommended for | Daily work where predictable behavior matters | Testing upcoming features and sharing feedback |

### How to switch channels

1. Open **Powertools -> Settings** and scroll to the **About** section at the bottom of any settings tab (such as **System** or **Accounts & Proxy**).
2. Change **Update channel** to **Beta** or **Stable**, then click **Check for updates** to install.
3. Returning from Beta to Stable **does not force a downgrade**. The plugin stays on your current build until a newer Stable version is published. Switching channels preserves settings, saved accounts, and local usage history.

### Highlights in v2.20.0 Stable

The following features from `v2.20.0-beta.x` are now included in `v2.20.0` Stable (upcoming experimental features will ship first in `v2.21.0-beta.x`):

- **Workspace and offline previews**: Composer Git status and branch switcher bar (open workspace folder, search and switch local branches, inspect worktree checkouts, off by default); offline Office preview for `.xlsx`, `.csv`, `.tsv`, and `.docx` (off by default); local HTML preview in the built-in browser (off by default).
- **AI helpers and external subagents**: Local **Claude Code CLI** backend for external subagents; unified multi-column provider, model, and reasoning-effort picker; composer prompt enhancer (`Alt+Shift+E` by default with custom hotkey recording and one-click restore, off by default); separate translation target language and custom sidebar title translation prompt.
- **Quota planning and extra sources**: Local 7-day weekly quota pace line and daily budget guidance; offline quota snapshots, account notes, and click-to-open burn curves; configurable extra usage sources (toggle `agy` CLI merging, include local T3 Code / Orca Antigravity ACP sessions, and optionally include safety precheck models); actual response model and routing variant observation across stats and request events.
- **Themes, sync, and UI toggles**: Multi-theme custom CSS manager (4 built-in presets including `pixel-mascots`, per-theme `.css` files, and preset reset); WebDAV sync for non-secret settings, CSS themes, custom dictionaries, and account notes; macOS animation frame rate cap (15 to 60 FPS); sidebar creation-date prefixes, auto-expand main thinking blocks, auto-collapse MCP tool cards; curated companion extensions directory with local detection.

---

## Useless Features (But Cool)

<p align="center">
  <img src="docs/images/card-border-beam.webp" alt="Working composer border beam preview" width="100%" />
</p>

<p align="center">
  <img src="docs/images/card-sidebar-beam.webp" alt="Sidebar running border beam preview" width="100%" />
</p>

<p align="center">
  <img src="docs/images/card-progress-orb.webp" alt="3D task progress particle orb preview" width="100%" />
</p>

- **Working composer border beam (off by default)**: Uses a lightweight WebGL shader to animate around the composer while the agent is working and stops rendering once idle, with 6 color palettes and a `0.25x - 2.0x` speed control.
- **Sidebar running border beam (off by default)**: Highlights active conversations in the sidebar with **Bottom sweep**, **Inner pulse**, or **Outer pulse** styles, switching to amber when waiting for approval.
- **3D task progress orb (individually toggleable)**: Renders a 3D particle orb in the right Overview Task Progress card that morphs across 5 live states (Solving, Searching, Working, Composing, and Connecting), pausing automatically when the window is unfocused or hidden; can be turned off independently under **Settings -> Stats & Chat** to keep only the checklist and dot bar.

---

## Installation

> Requirements: Antigravity installed and launched at least once. Uses local Node.js `>= 22.13` or falls back to Antigravity's bundled `agy-node`. No `npm install` or administrator privileges required.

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

Reinstalling keeps saved settings and does not force-close Antigravity. Restart Antigravity after finishing your task; **Powertools** will appear in the left sidebar. On macOS, opening the original app automatically relaunches once with the debug flag when needed, or you can create a direct-launch app at `~/Applications/Antigravity (Powertools).app` from Settings (if pinned to the Dock, the original signed app opens as a separate Dock tile due to macOS bundle ID matching; remove the launcher anytime from **Settings -> System** or by moving it to the Trash).

### Updates and uninstall

- **In-app updates**: Open **Powertools -> Settings -> About -> Check for updates** and click **Install update**. Packages are SHA-256 verified and roll back automatically if startup fails.
- **Uninstall**: Run `powershell -NoProfile -ExecutionPolicy Bypass -File .\uninstall.ps1` (Windows) or `sh ./uninstall.sh` (macOS / Linux / WSL2). Append `--keep-settings` to preserve preferences. Native chat history, accounts, and other plugins are untouched.

---

## Configuration

All options apply live across the 6 categorized tabs in **Powertools -> Settings**, with cross-tab search, per-section reset, JSON export/import, and full reset.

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
| Enable Powertools | On | Master switch; pauses UI enhancements while keeping saved settings |
| Language | System locale | Choose from 13 interface languages |
| Local font and weight | Client defaults | Search local fonts and set UI/code font and weight (terminal keeps default) |
| Compact layout | On | Tightens line height, block spacing, and tool rows while keeping client font size |
| Tint user message bubbles | Off | Adds background tint and border to user messages with presets, custom color, and strength |
| Custom CSS | Off | Hot-reloading local `custom.css`; Beta adds multi-theme manager with 4 built-in presets |
| Titlebar quick overview | Off | Adds a top-right trigger to open the Powertools popover over the active chat |

### Motion & Sidebar

| Setting | Default | Description |
| --- | --- | --- |
| Animation frame rate (Beta) | Match display | Cap status indicators and 3D orb rendering at 15, 24, 30, 45, or 60 FPS on macOS |
| Working composer border beam | Off | Animated border beam while working with 6 palettes and speed slider |
| Composer quota halo | Off | Draws remaining quota along the composer border with window and tone options |
| Sidebar running border beam | Off | Sweep or pulse border on active sidebar chats (amber when waiting for approval) |
| Show creation date in sidebar titles (Beta) | Off | Adds a muted `MM-DD` creation date prefix without changing saved titles |
| Sidebar running conversations group | Off | Pins active chats, subagents, and approval items at the top of the sidebar |
| Conversations per project | `Default (6)` | Controls visible chats per project (`Default (6)`, `1-10`, or `Show all`) |
| Taskbar unread badge | On | Shows `(N)` unread count in the window title when background chats complete |
| Persistent outline / Keep Overview | On | Keeps turn navigation visible and preserves Overview panel state across chats |
| Pin Overview in narrow windows | Off | Keeps Overview docked when narrow (also toggleable via the Overview pin) |
| Composer worktree & branch bar (Beta) | Off | Displays workspace path and searchable local Git branch switcher above the composer |

### Stats & Chat

| Setting | Default | Description |
| --- | --- | --- |
| Merge external usage sources | CLI on / others off | Merges `agy` CLI usage; Beta adds independent CLI toggle, local T3 Code / Orca ACP, and safety precheck models |
| Cost basis / Token unit / Currency | Standard / `K/M/B` / `USD` | Choose standard/promo rates, compact/Chinese units, and 16 currencies with live FX rates |
| Context ring / Speed & stats | On | Context breakdown and speed dial with semantic, muted, or icon-only styles |
| Composer quota indicator | Off | Displays `Auto`, `5h`, `Weekly`, or concentric `5h + Weekly` quota beside the context ring |
| Task progress / Overview quota | On / Off | 3D orb (individually toggleable), 20-dot progress bar, step list, and account/Codex quotas |
| Subagent stats / Turn duration / Footer | On / On / Off | Per-subagent usage, turn duration headers (click for tools), and reply footer stats |
| Stage updates / Parallel search & read | Off / Off | Brief progress updates folded on completion; optional guidance to batch file reads |
| Auto-expand thinking blocks (Beta) | Off | Keeps main-chat thinking blocks expanded while respecting manual collapse |
| Auto-collapse MCP tool cards (Beta) | Off | Collapses finished (or default) MCP tool cards without hiding active, pending, or failed cards |
| Full-text search in native picker | On | Searches message bodies, code blocks, and terminal commands inside native search |
| Branching / Edit / Export / File menu | On | Session forking, inline edit, Markdown export, **Open with >**, and `ssh` paste parsing |
| Auto-attach long pasted text | Off | Converts plain text over threshold (`1K-8K` chars) into private `.txt` attachments |
| Office preview (Beta) | Off | Offline `.xlsx`, `.csv`, `.tsv`, and `.docx` preview with search, sheets, and outline |
| Local HTML preview (Beta) | Off | Opens local `.html` / `.htm` files inside the built-in browser over a random loopback token |
| Drop folders onto sidebar | On | Drag local folders onto the sidebar to create or open projects |

### Accounts & Proxy

| Setting | Default | Description |
| --- | --- | --- |
| Enable multi-account switching | Off | Opt-in with risk notice; sidebar switcher, hide Claude/GPT quota option, and auto-switch |
| Application proxy (no TUN) | Off | HTTP / SOCKS5 / HTTPS proxy with auto-detection, connectivity check, Force HTTP/1.1, and direct shortcut |

### System

| Setting | Default | Description |
| --- | --- | --- |
| macOS auto-relaunch / Direct-launch app | On / Opt-in | Auto-relaunches once with debug flag on cold start, or creates a `~/Applications` launcher |
| Context target (Experimental) | `Default` | Choose `Default`, `256K`, `500K`, or `1M` (`Default` leaves client behavior unchanged) |
| Multi-device usage sync | Off | Aggregates usage via shared folder or SSH (no chat bodies) with privacy-safe export |
| WebDAV sync (Beta) | Off | Syncs non-secret settings, CSS themes, custom dictionaries, and account notes without uploading credentials |
| Settings backup & reset | - | Export/import portable JSON settings (excluding secrets) or restore defaults |
| Update channel | `Stable` | Switch between Stable and Beta in About without forced downgrade |

### Advanced (Beta)

| Setting | Default | Description |
| --- | --- | --- |
| Thinking / Activity translation | Off | Translates thinking blocks and step summaries via built-in free engine or custom AI model; Beta adds independent target language |
| Auto-translate new conversation titles | Off | Translates auto-generated non-target-language titles in place; Beta adds custom prompt |
| Composer intent prediction | Off | Inline `Tab` follow-up suggestions in idle empty composers |
| Composer prompt enhancer (Beta) | Off | `Alt+Shift+E` (customizable hotkey) in-place draft rewrite using workspace context with one-click restore |
| Subagents (Powertools) | Off | Delegates local repository tasks via MCP to local Codex, Claude Code CLI (Beta), or custom models |
| Custom providers & model picker | - | Configure OpenAI, OpenAI Responses, Anthropic, and Gemini providers with unified multi-column selection |

### Environment variables & paths

| Name / Path | Description |
| --- | --- |
| `ANTIGRAVITY_USER_DATA_DIR` | Custom Antigravity user-data directory for isolated profiles |
| `ANTIGRAVITY_CLI_DATA_DIR` | Custom `agy` CLI data directory (defaults to `~/.gemini/antigravity-cli`) |
| `ANTIGRAVITY_CDP_PORT_FILE` | Explicit path to `DevToolsActivePort` (also honors `AGY_BROWSER_ACTIVE_PORT_FILE`) |
| `~/.gemini/config/plugins/agy-powertools/` | Installed plugin files and runtime scripts |
| `~/.gemini/antigravity/plugin_data/agy-powertools/` | Saved settings, account metadata, quota history, and pricing cache |

</details>

---

## Community Extensions

The extensions below are maintained and published independently by community authors and are not bundled with official Powertools releases. They run alongside Powertools using documented boundaries; installation, compatibility, and issue reports belong to each project's repository. Review third-party code before installing.

- **[agy-supplier-models](https://github.com/holoiallo/agy-supplier-models)** (by [`@holoiallo`](https://github.com/holoiallo), [Releases](https://github.com/holoiallo/agy-supplier-models/releases)): Reuses Powertools custom provider settings to expose third-party models inside the native model selector for main-chat use and tool calling.
- **[agy-colab-panel](https://github.com/cyscjl/agy-colab-panel)** (by [`@cyscjl`](https://github.com/cyscjl), [Releases](https://github.com/cyscjl/agy-colab-panel/releases)): Displays Google Colab CU balance and RAM/GPU usage inside Antigravity with keep-alive and auto-queue support.
- **[agy-powertools-mods-windows-tray](https://github.com/Arcueid77/agy-powertools-mods-windows-tray)** (by [`@Arcueid77`](https://github.com/Arcueid77), [Releases](https://github.com/Arcueid77/agy-powertools-mods-windows-tray/releases)): Opt-in Windows x64 tray helper that hides minimized Antigravity windows to the system tray and restores them on demand.
- **[agy-powertools-mods-agent-commander](https://github.com/buguoshixc/agent-commander)** (by [`@buguoshixc`](https://github.com/buguoshixc), [Releases](https://github.com/buguoshixc/agent-commander/releases)): Bridges locally installed ACP/CLI coding agents (DSH, Qoder Desktop/CLI, OpenCode, Gemini CLI) into Powertools Subagents and official MCP.

**Build a companion extension**: See the [Companion Plugin Authoring Guide](docs/COMPANION_PLUGINS.md). New extensions should follow the `agy-powertools-mods-<slug>` directory and ID naming convention, install side by side under `~/.gemini/config/plugins/` without modifying Powertools files, mark injected DOM roots with `data-agy-ext-root`, and read shared theme CSS variables and provider metadata in read-only mode. Open a pull request adding your entry to `plugins/registry.json` to appear in the Settings directory.

---

## Changelog

### v1.3.0 (Synced with upstream v2.19.5 - v2.20.21)
- **Full Antigravity 2.39.0 - 2.43.x compatibility & upstream `v2.19.5` - `v2.20.21` integration**:
  - Integrates all updates from [`WhiteBr1ck/agy-powertools`](https://github.com/WhiteBr1ck/agy-powertools) `v2.19.5` through `v2.20.21`: Antigravity 2.39.0 scope bridging, 2.40.0 dynamic-port HTTP loopback and unified auth token support (#591, #655), 2.41.0 / 2.41.1 tooltip & sidebar compatibility (#648, #653, #661), 2.42.0 Gemini Helium pricing & unified model stats, and 2.43.0 settings row guard fix (#817, #819), localized permission prompt auto-allow (#840), deferring auto-updates while external subagents run (#844), improved auto-switch (#833), prompt-enhance reference preservation, mixed-DPI Overview pinning (#832), and long Remote Control telemetry (#810).
- **Codex Edition upgrades synced to Codex desktop 26.1212**:
  - Migrates Codex progress hooks, text transition suppression, lossless image/GIF passthrough, and composer annotation hooks onto the 2.39+ Closure-IIFE scope bridge; removes the 3 MiB image compression limit while preserving animated GIFs; adapts to Antigravity 2.38+ `.shimmer-text-track` layout, matches Codex desktop shimmer brightness (68% foreground base to 100% foreground peak) and trims the 48px bottom fade overlay to 24px with extra latest-turn clearance; adds support for Codex desktop's new `fonts.content` reading font, `accentSource` (`chatgpt` / `custom`), and `corner-shape: superellipse(1.5)` squircle corners on sidebar items and action pills.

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

<details>
<summary><strong>View upstream incremental release history (v2.19.5 - v2.20.21)</strong></summary>

### v2.20.21

**Bug Fixes**
- **accounts** Fix auto-switch not triggering when the quota is used up but a small remainder is still shown. Candidate accounts are now found for Orchestrator (Neon / Carbon) and custom provider models, and accounts without the current model are skipped (#833)
- **auto-allow** Fix auto-allow for permission prompts not working when Antigravity uses its own non-English interface (#840)
- **providers** Fix CommandCode requests being rejected because the session ID was missing (#839)
- **updates** Postpone automatic updates while external subagents are running, so their work is no longer interrupted (PR #844)
- **install** Fix installs and updates failing when `.gemini` is on an exFAT drive (#843)
- **git** Fix branches that share a name with a tag being listed incorrectly in the composer and failing to switch (PR #834)

### v2.20.20

**Bug Fixes**
- **prompt-enhance** Fix prompt enhancement dropping `@file` references and slash commands. Questions now stay questions instead of turning into requests to change code
- **overview** Fix the Overview panel disappearing after the window moves between displays with different scaling (PR #832)
- **proxy** Fix password-only proxies losing their password and failing to connect after an in-app restart (PR #827)
- **subagents** Fix the original conversation being woken when another conversation had taken over waiting on an external subagent (#828)

### v2.20.19

**Bug Fixes**
- **translate** Fix whole thinking blocks being translated again after thinking ends. Finished paragraphs are kept and only missing ones are translated (#822)
- **remote-control** Fix long Remote Control conversations not showing context, speed, and usage. Extremely long conversations may still not show them (PR #810)

### v2.20.18

**Bug Fixes**
- **compat** Support the updated Antigravity 2.43.0 settings row structure, fixing the compatibility guard error that blocked plugin startup after updating (#817, #819, PR #812)
- **i18n** Support Antigravity 2.42+ / 2.43.0 official localized UI for sidebar group styling, conversation right-click menus, Copy final answer only, live session state detection, and Turkish duration labels (PR #821)

### v2.20.17

**Bug Fixes**
- **overview** Keep the active weekly cycle window steady during quota refreshes so the Overview page no longer flickers between today's usage and the full weekly range

### v2.20.16

**Features**
- **plugins** Add Project Style (per-project gradients, icons, and unread badges, PR #791) and Command Hang Guard (bounds background command notification timeouts to prevent silent stalls, PR #808) to the community companion extension directory

**Bug Fixes**
- **settings** Hoist the shared Translation Engine and Target Language controls to the top of the Translation group, removing duplicate dropdowns from the three sub-panels and hiding the empty title drawer under non-AI engines (#807)
- **quota** Prevent slight upstream reset-time drift within the same cycle from miscalculating the weekly quota cycle start time
- **accounts** Support Antigravity 2.40 unified login token files so multi-account switching and Remote-SSH quota lookup stay functional (#655)
- **sidebar** Suppress stale running states from finished conversations and leftover subagents so sidebar running beams and badges do not stay stuck (PR #792)
- **sidebar** Retry applying the per-project visible conversation limit when the sidebar mounts late after startup (#800, PR #804)
- **providers** Raise the custom provider API key limit from 512 to 8192 characters and log a warning when skipping invalid stored entries (#801, PR #802)
- **intent** Increase the output token budget for Gemini reasoning models in composer intent prediction so internal thinking does not leave empty suggestions (#795, PR #796)
- **macos** Detect renamed or repackaged Antigravity app bundles by app identifier rather than filename alone (PR #786)

### v2.20.15

**Bug Fixes**
- **codex** Fix Codex external subagent file edits showing `(+0 -0)` by recovering actual added/removed line counts and diffs from local session logs, and show the change kind instead of fabricating `(+0 -0)` when counts are unavailable

### v2.20.14

**Features**
- **remote-control** Add live context ring, generation speed, TTFT, Overview turn details, task progress, and subagent stats for single-window Remote Control (`rc~`) conversations without SSH setup (#777)
- **subagents** Show active and waiting external subagents inline in the single-row composer header with one-click jump to live output, and keep the composer working beam active (amber while waiting) (#772, #778)
- **context** Add a 400K preset to the default Context Target setting and per-conversation switcher (#780)
- **providers** Attach isolated session routing headers for OpenCode Go requests to avoid provider rate-limit rejections (#527, #783)

**Bug Fixes**
- **remote-control** Fix sidebar beam, composer beam, hover preview, prefetch, branching, and draft scoping breaking on tilde-delimited Remote Control (`rc~`) conversation IDs (PR #776)
- **sidebar** Reduce rendering work and cache sidebar monitor state to cut idle CPU and GPU usage when running beams and the monitor group are enabled (#785)
- **install** Allow installing and updating on Windows when the user profile path is a directory junction or symlink pointing to a real non-ASCII home folder (#779)
- **wsl** Fix WSL2 debug port discovery failing when the Windows username contains non-ASCII characters (PR #781)
- **i18n** Add accurate static translations for "Message from parent agent" across all 13 languages (#784)

### v2.20.13

**Bug Fixes**
- **models** Merge legacy "Gemini 4 X" and current "Gemini X" model names into one canonical entry across Overview, Requests, Pricing, and filters (#771, PR #775)

### v2.20.12

**Features**
- **sidebar** Add an opt-in confirmation dialog before archiving conversations or projects (off by default, focusing Cancel by default to prevent accidental archiving) (PR #768)
- **plugins** Add Delete Guard (two-layer delete guard for Turbo mode, currently Windows x64) to the community companion extension directory (PR #773)

**Bug Fixes**
- **pricing** Support the updated Google AI Studio pricing page table format so refreshing official model prices works on Stable (PR #765)
- **webdav** Fix saving WebDAV passwords under WSL so it uses Windows Credential Manager instead of failing (#767, PR #769)

### v2.20.11

**Bug Fixes**
- **pricing** Support Antigravity 2.42.0 Gemini element display names without "4" and include built-in Gemini Helium official baseline pricing, fixing blank costs and stalled quota budget estimates (#763, PR #762)
- **routing** Recognize non-4 Gemini element display names alongside their matching backend response models so requests and turn summaries are no longer flagged as cross-family mismatches (#761, PR #762)
- **accounts** Apply the same non-4 Gemini element model matching to free-tier guards and account model capability checks (PR #762)
- **hooks** Disable the external wakeup hook whenever External Subagents is turned off so ordinary MCP tool calls avoid spawning an extra Node process (#757)
- **i18n** Support Antigravity 2.42.0 official localized "Worked for" duration labels and local machine sidebar subtitles across languages

### v2.20.10

**Features**
- **sidebar** Add an opt-in setting (off by default) to hide the "This computer" label suffix on local projects and chats in the left sidebar to reclaim title width (PR #755)
- **plugins** Add Auto Skill (pitfall capture and progressive Skill management) to the community companion extension directory (PR #727)

**Bug Fixes**
- **linux** Support Antigravity 2.42.0 renaming the Linux binary and desktop entry to `antigravity-app` so launcher detection and recovery keep working (#747, PR #754)
- **preview** Fix Office document preview failing when quoted document attributes contain unescaped `>` characters (PR #730)
- **wsl** Fix WSL drive mount parsing misreading drive roots when no option delimiter follows (PR #737)
- **update** Fix version comparisons treating invalid version strings as valid ordering matches (PR #736)

### v2.20.9

**Features**
- **i18n** Raise the custom translation dictionary limit to 5000 entries and log a truncation warning when exceeded (#708, PR #711)
- **plugins** Add Chat Images (conversation media and file wall preview with message jump) to the community companion extension directory (PR #703)

**Bug Fixes**
- **compat** Show a floating fallback notice card in the bottom-right corner of the main window when a client upgrade breaks compatibility, with update checks, one-click install and collapsible diagnostic details (#704, PR #710)
- **update** Defer failed host-managed background service recovery to a detached worker with retry backoff and limits, avoiding repeated relaunches or stale rollback confusion (#693, PR #695)
- **windows** Support on-demand administrator elevation handoff when relaunching an elevated Antigravity client (#706, PR #707)
- **native** Always use chunked fallback when reading local frontend resources fails, expose debug port reachability in health diagnostics and bypass leaked environment proxies on loopback requests (#649)
- **accounts** Fall back to raw secret bytes on Linux keyrings when UTF-8 decoding fails during credential lookup (#701, PR #705)
- **accounts** Pass account quota groups when checking model availability so cross-group model eligibility is evaluated accurately (PR #700)
- **ui** Detect companion plugin panels in the right auxiliary pane and exclude them from sibling tab switching to avoid unintended occlusion (#691, PR #696)
- **composer** Allow auto-attaching pasted text up to 1 MB as a `.txt` attachment in SSH remote windows (#713, PR #716)
- **proxy** Support multi-wildcard `*.` and leading-dot domain patterns in proxy bypass rules (PR #699)
- **plugins** Separate single-turn latest context usage from cumulative session totals for companion extensions (#697, PR #698)

### v2.20.8

**Features**
- **ui** Show per-turn stats (duration, tokens and speed) at the bottom of right-side `/btw` side-conversation replies (PR #628)

**Bug Fixes**
- **update** Allow the background sidecar to check and install same-major compatible updates when a client upgrade breaks UI injection, with rate-limit backoff and persistent rollback protection (PR #667)
- **ui** Stop auto-opening the right Overview overlay when switching narrow or split windows (#654, PR #664)
- **sidebar** Fix project conversation display limit changes not taking effect and localized sidebar lookup failures, resetting expanded project groups when the limit changes (#671, PR #674)
- **ssh** Fetch frontend bundle resources in chunks over SSH and WSL2 while preserving initial errors, and coalesce concurrent remote usage requests with tighter timeouts (#636, #672, PR #686)
- **wsl** Open WSL2 paths properly in Windows Explorer when using "Reveal in Folder" (#650)
- **windows** Scan redirected Desktop, Public and Startup folders for Windows shortcuts, restore only launch flags added by Powertools, and self-heal Windows subagent wakeup hook environments (#547, PR #629, PR #690)
- **macos** Avoid misclassifying desktop windows launched with inherited terminal SSH variables as remote SSH sessions (PR #663)
- **subagents** Restore automatic retry for OpenAI-compatible output token limit fields when not explicitly configured (#680, PR #683)
- **translation** Abort sibling requests immediately when an AI batch summary translation worker fails, and count all Unicode letters for Thai, Arabic and Greek titles (#681, PR #684)
- **sync** Fix extra external ACP directory filtering in multi-device sync, peer refresh cooldown resets, shutdown/attach races and Windows non-empty directory cleanup during updates (#682, PR #685)
- **i18n** Clarify ambiguous Chinese worktree and conversation menu labels, polish English UI copy, and fix fallback text and plural forms (PR #641, PR #642)
- **perf** Release detached timing nodes and coalesce repeated chat view updates to reduce lag and memory growth in long chats (#678)

### v2.20.7

**Bug Fixes**
- **native** Support Antigravity 2.41.0 and 2.41.1, fixing broken tooltip and sidebar conversation list integration that prevented the plugin UI from loading after upgrading (#648, #660, PR #651, PR #653)
- **stability** Stop repeatedly reinjecting the UI script after a compatibility failure, preventing client memory from growing or crashing when the plugin cannot load (#661, PR #662)
- **perf** Pause composer glow-border rendering when collapsed, scrolled offscreen or unfocused, and honor the configured animation frame rate to reduce GPU usage (#625)

### v2.20.6

**Features**
- **update** Allow plugin updates when `~/.gemini` is a Git dotfiles repository via an environment variable (#607, #616)

**Bug Fixes**
- **ui** Prevent single tildes in responses (such as numeric ranges) from rendering as strikethrough while keeping standard double-tilde strikethrough (#618)
- **perf** Avoid repeated full-file rewrites of usage cache and quota sample files while idle (#617)
- **composer** Convert locally pasted text, code and log files into path mentions to match native drag-and-drop (#597)
- **translation** Isolate thinking-translation source text and drop hijacked outputs so the model does not execute content as instructions or pollute the cache (#604, #610)
- **subagents** Allow selecting the persistent reasoning effort for GPT-6.3 Astra and recognize it in lightweight reasoning auto-detection (#605, #613)
- **i18n** Apply custom dictionary overrides (`custom-i18n.json`) to home screen greetings and prompt suggestions (#614)
- **windows** Fix process detection when the Windows username contains non-ASCII characters or parentheses (#606, #615)
- **privacy** Redact Basic authentication headers and secret access keys in logs and transcripts (#570, #571)

### v2.20.5

**Bug Fixes**
- **accounts** Protect saved accounts and notes when the account list cannot be read (#581, #600)
- **native** Fix repeated disconnects and reconnects in long-running windows (#572)
- **macOS / Linux** Fix failed background wakeups and unexpected windows after upgrades from older versions on macOS and Linux (#584)
- **update** Cancel queued automatic installs when update checks are off, sync preferences across windows and avoid false failure notices (#582)
- **composer** Keep edited file references and line breaks in earlier messages without overwriting drafts if resending fails (#579)
- **progress** Keep running parallel tools visible and clear the previous turn's errors and tasks (#576)
- **usage** Include sessions from newer Orca versions and correct historical model names and usage details (#583, #598, #599)
- **translation** Prevent pending translations from refilling a cleared cache (#578)
- **ui** Keep footer numbers steady, follow the sidebar accent color and match statistics text to native menus (#569, #596, #601)

### v2.20.4

**Bug Fixes**
- **native** Support Antigravity 2.40.0. Fix the plugin UI not appearing and getting stuck waiting for the Antigravity window after the upgrade (#573, PR #591)

### v2.20.3

**Bug Fixes**
- **codex** Fix Microsoft Store Codex being reported as not installed when its detection timed out (#568)
- **update** Fix in-app updates failing every time with "update in progress" (#475)

### v2.20.2

**Bug Fixes**
- **macos** Fix every MCP tool call being blocked after installing on macOS (#554, PR #562)
- **ui** Fix the voice mode button still showing when "Hide composer voice mode button" is on (#559, PR #560)
- **subagents** Remove the square blue focus box in the subagent sidebar composer (#553)
- **launcher** The startup prompt now gives the real reason, that Powertools did not load with Antigravity this time, instead of claiming an update (#547)
- **ssh** Prefer a remote Node that supports statistics, and ask for Node.js 22.13 or later in session stats when it is too old (#539)
- **outline** Fix misplaced navigation dots in Overview and the sidebar for chats with inline edits or rollbacks (#561)
- **quota** Fix the weekly 100% quota estimate coming out far too low after many samples (#548)
- **subagents** Cap retries when external subagents hit context compaction or malformed tool calls, and keep waking the parent chat after the MCP host exits unexpectedly (PR #543, PR #556)

### v2.20.1

**Bug Fixes**
- **settings** Stop saved settings from being reset to defaults after the settings file could not be read at startup, and fix average speed sometimes showing higher than peak speed (#534)
- **translate** Stop custom AI translation from answering step and command summaries as instructions, stop recording empty thinking translations as successful, and translate late-loading thinking blocks and side questions (`/btw`) (#523, #524, #525, #508)
- **perf** Fix occasional high background CPU usage when automatic new-chat title translation is on (#491)
- **update** Recover from interrupted in-app updates and confirm the new version is actually running afterwards (#477)
- **edit** Fix Enter and Esc occasionally not working during inline message editing, which could leave the composer inside an old message (PR #538)
- **sidebar** Stop repeating the project name in titles when Antigravity 2.39 groups by project, and keep the monitor list submenu from closing early (#537, PR #484)
- **ui** Fix misaligned outline dot tooltips, and leftover composer rings and title changes after turning UI toggles off (#530, PR #533, PR #502)
- **i18n** Translate the Antigravity 2.39 system context menus and finish remaining Traditional Chinese home screen labels (PR #486, #497)
- **subagents** Fix missing parent wake-ups after external subagents finish, workers stuck as running after a host crash, and follow-up permissions not scoped to the current conversation; recognize the DeepSeek V4 1M context window (#540, #496, #479, PR #483)
- **progress** Fix concurrent tool timing and duplicate badges in Overview (PR #513)
- **wsl** Fix the repeated restart prompt under WSL2 when appendWindowsPath is set to false (#518)
- **macos** Fix file copy for paths containing non-ASCII characters or spaces (#507)
- **accounts** Show specific reasons when an account switch fails, and recover from Antigravity 2.39 startup hook or quota refresh failures (PR #482, #478)

### v2.20.0

**Features**
- **stable** Consolidates `v2.20.0-beta.1` through `beta.23` into Stable: Antigravity 2.39.0 compatibility and quota sync, local Claude Code CLI subagent backend with native automatic wakeup (#437), external Antigravity ACP auto-discovery with per-account quota attribution, composer Git branch bar, offline Office and local HTML previews, multi-theme custom CSS manager, WebDAV non-secret sync, composer prompt enhancer, 7-day weekly quota pace line, model routing variant comparison, account privacy masking (PR #433), and curated companion extensions directory (adding Agent Commander ACP Bridge, PR #466)
- **i18n** Add an independent "Localize Antigravity native UI" toggle to keep Antigravity native UI in English while applying the selected language only to Powertools (#470, PR #471)
- **ui** Add a thickness setting for the working composer border beam (PR #445)
- **subagents** Forward live context usage data in external subagent tool results (PR #426)

**Bug Fixes**
- **perf** Cut UI localization overhead during streaming replies and pause background observation when host UI is set to English or disabled (#452)
- **update** Fix Windows in-app update failures on non-ASCII user paths (#454, PR #456) and retry transient file-lock errors during backup replacement (#461)
- **subagents** Recover cleanly when direct-API reasoning models hit output length limits during context compaction (#472, PR #473)
- **sidebar** Preserve FIFO ordering in the running group and fix keep-read item drops (PR #450)
- **ui** Align the intent-prediction `[Tab]` badge and refresh icon (PR #451), match the Actual model row font size in Session Stats, and improve Markdown reply matching for intent context (#458)
- **sidecar** Add timestamps to sidecar status logs (#453), skip launcher healing while disabled, and add an Antigravity FAQ risk notice to auto-switch (#444)
- **ssh** Back off SSH authentication failures to 5 minutes with clearer non-interactive key setup guidance (#463)

</details>

<details>
<summary>v2.20.0 Beta history (v2.20.0-beta.1 - v2.20.0-beta.23)</summary>

- **v2.20.0-beta.22 - beta.23**: Restored Antigravity 2.39.0 compatibility and quota sync; localized v2.38+ start-screen greetings and personas across 13 languages (#443); added Hide composer voice mode button toggle (#447); fixed auto-translation for new pinned chats (#420, #449).
- **v2.20.0-beta.20 - beta.21**: Added native automatic subagent wakeup (#437) and default model/effort lock (#422); unified external Antigravity ACP discovery with per-account quota attribution; added account privacy masking (PR #433) and update feed fallback (#430); improved UI performance, native file reveal, and macOS relaunch (#427, #432, #442).
- **v2.20.0-beta.16 - beta.19**: Added per-session context target (#417), companion subagent adapter protocol (#406), Orca ACP usage (PR #413), expandable routing variant comparison (#392, PR #402), and inline intent-prediction refresh (PR #404); hardened Windows updater and proxy (#399, PR #418) and aligned sidebar styling, SSH traffic, and 13-language Fork menus (#398, #416).
- **v2.20.0-beta.15**: Switched Windows in-app updates to a static batch launcher with fallback to reduce AV false positives (#382, #396); fixed Windows locked-folder uninstall and Electron **Open with** (#394); cut idle CPU in sidebar title translation (#388), added chunked large-history transfers (#387), restored narrow-layout outline tooltips (#390), and added quick switcher countdowns, Hide Claude / GPT quota (#393), and 13-language routing variant tracking (PR #391).
- **v2.20.0-beta.14**: Turned off stage updates, parallel search guidance, and context target overrides by default for new installs; added local Claude Code CLI subagents (PR #372), composer Git branch bar (PR #380), T3 Code ACP usage tracking (PR #335), offline quota snapshots and burn curves (#375), companion directory, copy file path, and Markdown export; completed Antigravity v2.37/v2.38 13-language coverage and fixed symlink upgrades and large-file paste (#336, PR #343, #367, #373).
- **v2.20.0-beta.13**: Added Phase 1 WebDAV sync for non-secret settings, themes, dictionaries, and account notes (PR #331), unified multi-column model and reasoning picker, optional safety precheck tracking (#332), custom title translation prompts (PR #329), and 13-language home greetings (PR #333); adapted to Antigravity v2.38.0 sidebar layout and added a Sidecar recovery button (#338, #341, #351, #360).
- **v2.20.0-beta.12**: Improved Windows hot-update process isolation with automatic rollback on interruption (#319); moved Windows credential probes off the main thread (#318); reduced idle SSH sync traffic (#324); added optional local Codex quota badges in Overview (#316); updated sidebar monitoring with native sizing, keep-read, and `/btw` sub-rows (#315, #317, #321); added built-in `pixel-mascots` CSS theme preset (#322).
- **v2.20.0-beta.11**: Hardened active-account verification and deferred macOS switching until exit (PR #300); connected the sidebar monitoring group to native context menus (PR #302); added image and ephemeral flags for Codex subagents (#307); improved long-chat prediction (#306) and title translation (#304).
- **v2.20.0-beta.10**: Fixed dark-mode styling mismatches in built-in CSS themes (#298); aligned multi-account views with the live login email and added mismatch warnings (PR #296); added read-only stream-stall detection and 90-second silence notices (#297); fixed Linux X11 frameless popover clipping (PR #236).
- **v2.20.0-beta.9**: Added local 7-day weekly quota pace reference markers (#285); added one-click Markdown session export (#282); added customizable hotkeys for prompt enhancement (#292); added Codex speed tiers (PR #295); preserved the native conversation outline on narrow windows (#280).
- **v2.20.0-beta.8**: Expanded composer context and speed popovers with collapsible subcategories, TTFT percentiles, and retry summaries (#264); added Overview cross-filtering, drill-down links, and side-by-side distribution cards (#275).
- **v2.20.0-beta.7**: Split activity summary translation into its own toggle (#271); hardened translation caching and hover-for-original view (#266 - #270); improved proxy pooling, large clipboard paste handling (1-32 MiB, PR #265), analytics cache writes, and background `/btw` tracking.
- **v2.20.0-beta.6**: Fixed false remote-SSH detection on local windows in Office preview, HTML preview, and prompt enhancement (PR #251); added quota-group targeting for auto-switch (#250); added a full-perimeter track to the composer quota halo (#254).
- **v2.20.0-beta.5**: Improved Office preview performance on large spreadsheets and documents (#245); added incremental log parsing, TTFT percentiles, and an optional shared quota pool toggle for multi-device sync (#234, #237, PR #239).
- **v2.20.0-beta.4**: Upgraded subagent model selection to a 3-column reasoning picker (#228); added built-in browser local HTML preview (#233), cache-hit sparklines (PR #230), separate translation target language (PR #221), and macOS animation FPS caps (PR #226).
- **v2.20.0-beta.3**: Converted pasted local files over 20 MB into native mentions (PR #211); added auto-expand thinking blocks, auto-collapse MCP tool cards (#218), and sidebar creation-date prefixes (PR #216).
- **v2.20.0-beta.2**: Tagged `App` vs `CLI` usage sources (#208); added manual OAuth code fallback for account login (#195); added composer prompt enhancer (PR #196) and offline Office preview (PR #164).
- **v2.20.0-beta.1**: Introduced the multi-theme custom CSS manager with Default, Warm paper, and Morandi mineral presets, per-theme files, and preset reset.

</details>

<details>
<summary>Earlier Stable releases (v2.10.0 - v2.19.5)</summary>

- **v2.19.3 - v2.19.5**: Added Thai as the 13th UI language and expanded live FX display to 16 global currencies (PR #232); tightened background quota polling (#231); fixed PowerShell ConstrainedLanguage installs and Windows update verification (#210, PR #213); improved async subagent launches and unpriced model tracking (#182, #183).
- **v2.19.0 - v2.19.2**: Added Stable/Beta channel switching, custom CSS editor (#184), automatic title translation (PR #175), project usage distribution, Linux SSH multi-account support (#170), sidebar running monitor group, and Windows direct-launch shortcuts (#168).
- **v2.18.0**: Launched external subagents (Powertools) delegating local repository tasks over MCP to local OpenAI Codex or custom providers with a docked pane and full workspace.
- **v2.17.0 - v2.17.3**: Added thinking translation, composer intent prediction, 4-protocol custom providers, multi-device usage sync, local proxy auto-detection, long-paste `.txt` attachment, dual-ring quota indicator, 3D progress orb, and compaction accounting.
- **v2.15.0 - v2.16.14**: Reorganized Settings into searchable tabs; merged `agy` CLI usage; added composer and sidebar border beams, titlebar quick overview, full-text search in native picker, dynamic **Open with >**, and 9 additional UI languages.
- **v2.10.0 - v2.14.3**: Added Antigravity 2.32 - 2.35 compatibility, multi-account switching, no-TUN proxy, SSH remote stats, WSL2 support, verified in-app updates, session branching, and inline message editing.

</details>

---

## License & Links

- **License & Attribution**: [MIT License](LICENSE) (Codex Edition built on [`WhiteBr1ck/agy-powertools`](https://github.com/WhiteBr1ck/agy-powertools); custom date-range calendar adapted from HextaUI using `react-day-picker` and `date-fns`; see [lib/vendor/NOTICE.txt](lib/vendor/NOTICE.txt))
- **Issues**: [GitHub Issues](https://github.com/BlueMiniFatFish/agy-powertools/issues) (please include OS, Antigravity version, and plugin version)
- **Community**: [LINUX DO](https://linux.do/)
