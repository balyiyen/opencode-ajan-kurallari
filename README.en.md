# opencode-ajan-kurallari

🇬🇧 **English** | 🇹🇷 [Türkçe](README.md)

A **general working rules** template for AI coding agents (OpenCode, Claude Code, Codex, Cursor, etc.). Copy the `AGENTS.md` file and adapt it to your own use.

## Contents

- [Web tool (click and copy)](#web-tool-click-and-copy)
- [What does it do?](#what-does-it-do)
- [Usage](#usage)
- [Files](#files)
- [License](#license)

## Web tool (click and copy)

For those who don't want to download files: **https://balyiyen.github.io/opencode-ajan-kurallari/?lang=en**

- Toggle items with checkboxes; the result box contains **only your selected items**.
- Click **📋 Copy**, then paste into `~/.config/opencode/AGENTS.md`. Or download it as **⬇️ AGENTS.md**.
- You don't have to take everything; a section checkbox toggles the whole section, and you can turn individual items off too.

![Web tool screenshot](docs/assets/web-araci-en.png)

## What does it do?

These rules are added to the `AGENTS.md` file that an agent reads in every chat, clarifying **how it researches, how it asks questions, how it deletes files, and how it verifies changes**.

- **Working approach: research first, then apply** — Research online before fixing, never fabricate sources, ask before risky operations.
- **Duplicate check before a new project/task** — Check for an existing solution before proposing anything new.
- **Asking questions and decision-making** — Ask multiple-choice questions instead of guessing; clarify scope first.
- **Language and communication** — Short, clear answers; sparing emoji; honest reporting; complete commands.
- **Visual/media subagents (gorsel-*)** — Use the visual subagent pool in order when the main model can't read images or is weak at them; visual/media jobs only.
- **Personal data in shares and sample images** — No real personal data in GitHub/group/channel shares or test images; don't reuse names/usernames from the chat as examples without permission; use placeholders/masking.
- **Publishing to GitHub and automatic version updates** — Personal data/API cleanup; approval on first publish (including adding to the profile table), automatic push + version tag/Release on later versions.
- **File and deletion safety** — Move to Recycle Bin (no permanent delete), uninstall apps only with approval and the proper uninstaller, back up before editing.
- **Verification and testing** — Run build/test/lint after changes, syntax checks, visual verification.
- **GitHub sharing UI rules template** — Language selector, Telegram button, simple setup, vibecoding note, UI screenshots when sharing on GitHub.
- **Browser usage** — Don't touch the user's Chrome tabs; work in your own tab and close it.

## Usage

1. **Easiest way:** open the [Web tool](https://balyiyen.github.io/opencode-ajan-kurallari/?lang=en), pick the items you want, click **📋 Copy** (or download as **⬇️ AGENTS.md**).
2. **Global use:** save the copied content as `~/.config/opencode/AGENTS.md` (Windows: `%USERPROFILE%\.config\opencode\AGENTS.md`); OpenCode reads it in every chat. (If you downloaded the file, put it at the same path.)
3. **Per project:** put it in the project root as `AGENTS.md`.
4. For personal/machine-specific rules, fill in the placeholder examples under `examples/` and add them to `AGENTS.md`.

## Files

- `AGENTS.md` — Turkish general rules
- `AGENTS.en.md` — English version
- `README.md` — Turkish README
- `README.en.md` — This file (English)
- `docs/` — Web tool (GitHub Pages: click and copy) + `docs/assets/` screenshots
- `examples/kisisel-ornekler.md` — Placeholder personal rule examples (Turkish)
- `examples/personal-examples.en.md` — Placeholder personal rule examples (English)
- `LICENSE` — MIT license

## License

These rules are released under the **MIT** license — see [LICENSE](LICENSE) for details.

---

[![Telegram](https://img.shields.io/badge/Telegram-@yeb__dbm-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/yeb_dbm)

> 🤖 This project was made with **vibecoding**.
