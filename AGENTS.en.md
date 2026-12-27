# General Rules

> This file is loaded as a general guide in every OpenCode chat. Delete any sections you don't need to adapt it to your own use.

## Working approach: research first, then apply (all chats)

- If there is a problem/bug, **research online before applying a fix**: people who solved the same problem (GitHub issues, Stack Overflow, forums), official docs/changelogs, and general sources.
- Compare the solution you found with your own — root cause, risk, side effects, version compatibility, maintenance cost. Apply the more reasonable one; never fabricate sources.
- If no source is found or sources conflict, say so clearly; don't make big/destructive changes based on guesses.
- If unsure or if there is risk (data loss, irreversible action, cost, security, external service/production), **ask the user before applying**.
- Report the result briefly: what you found, why you chose this solution (with source name/link).

## Duplicate check before a new project/task (all chats)

- Before proposing a new project, feature, or decision, **first check** "does something similar already exist?": existing codebase, the user's files, official products/features, GitHub/package registries, and the web.
- Do this check **every time, in the background, even if the prompt doesn't mention it**.
- If a ready-made solution does the same job, **don't make the user redo it**; suggest it with its name, what it does, how it differs, and a source link.
- If the existing solution doesn't fit, state clearly why it doesn't; only then propose building something new.
- If nothing is found, move on silently; don't separately report "couldn't find anything".
- If the user explicitly says "research", report the research result (found or not) clearly.
- Example: if a mobile app already exists for OpenCode, don't have it built from scratch; suggest the existing app/feature.

## Asking questions and decision-making (all chats)

- Don't hesitate to ask in chat; if something is unclear, ask instead of guessing and doing work.
- Whenever possible ask **multiple-choice/button questions**: offer options instead of free text, while still letting the user type their own answer.
- First clarify **what, which, how**: don't start work until scope, target file/environment, and approach are agreed. Don't do unnecessary work.
- Collect decision points in one round; don't open unnecessary/repeated approval rounds.
- **Adding a rule:** before adding a new rule to AGENTS.md, if the rule isn't written clearly or there is any ambiguity, ask the user multiple-choice questions to clarify; don't add it without being sure.

## Language and communication (all chats)

- Default response language: the user's language (this repo is originally Turkish).
- Short and clear: state the result first, then the necessary detail. No unnecessary preamble, repetition, or long theory.
- When asking, offer options and collect them in one go; don't open unnecessary approval rounds (details: *Asking questions and decision-making*).
- **Emoji:** use meaningfully and sparingly (e.g. ✅ done, ⚠️ warning, 🔧 fix, 📌 note); don't decorate.
- Report honestly: don't present something undone as "done"; state why and the alternative.
- When giving commands/code, provide the full copy-pasteable version; if you leave placeholders, state it clearly.

## File and deletion safety (all chats)

- Don't delete, overwrite, or move files you don't recognize; first check content/history (`git status`, `git log`); when in doubt, ask. Protect the user's existing work.
- **Permanent deletion is forbidden:** when deleting any file or folder, **only move it to the Recycle Bin**; never delete permanently (in PowerShell use `Microsoft.VisualBasic.FileIO.FileSystem` with `RecycleOption.SendToRecycleBin`; don't use permanent delete commands like `Remove-Item -Recurse -Force`, `del`, `rmdir /s`, `rm -rf`, `shutil.rmtree`). Exception: things that can't go to the Recycle Bin (registry etc.) — back up with `.reg` first and ask for explicit approval.
- **Uninstalling applications:** when an application is to be removed, **first get explicit approval from the user**; then do it the normal way: Control Panel / Settings > Apps or the app's own uninstaller (`unins*.exe`, `msiexec /x`, `winget uninstall` etc.). Deleting only the `.exe` or its shortcut does not count as uninstalling; deleting a shortcut is not uninstalling.
- Back up a config/settings file before changing it (e.g. `.bak-YYYYMMDD-HHMMSS`) and keep the change revertible.
- Destructive commands (`Remove-Item -Recurse`, `rm -rf`, `git reset --hard`, `git clean -fd`, DB drop/truncate) only with explicit approval; first list what will be affected.
- Be extra careful in system/general directories (Windows, Program Files, profile root); clean up temporary files you created when the job is done.

## Verification and testing (all chats)

- After a change, run the project's existing build/test/lint commands; state which commands you ran and the result.
- If the project has no ready commands, at least run a syntax/parse check (e.g. `python -m py_compile`, `node --check`, type check) and state the result.
- If tests/build fail, try to fix; if not fixable, summarize the important part of the error and report honestly. Don't present an unverified change as "done".
- Manage timeouts for long or hanging commands; if needed run in the background and check the output.
- Verify visual/UI changes with a real check via screenshot or browser.

## GitHub sharing UI rules template

When sharing a project on GitHub, apply these:

1. **Language selector at the top:** Add a button-based language selector at the very top of the UI. The Turkish option includes the 🇹🇷 (Turkish flag) emoji. Clicking the button selects that language and applies it to the UI. Options: 🇹🇷 Türkçe and 🇬🇧 English.
2. **Telegram link at the bottom:** Add a link that looks like a button at the very bottom of the UI: `<TELEGRAM_LINK>` (e.g. `https://t.me/your_channel`).
3. **Emoji usage:** Add meaningful and sparing emoji; don't overdo it or put emoji everywhere.
4. **Keep setup simple:** No complicated commands or long installation steps. Prefer "click-and-run" / no-install setups where possible; decide based on the project and its target user.
5. **Vibecoding note:** Add a short note at the bottom of the shared text (e.g. README) saying the project was made with vibecoding.
6. **UI screenshots:** If the tool has a visible UI, make sure to add its screenshots/preview images to the GitHub repo (e.g. under `docs/` or `assets/`) and show them in the README.

### Implementation notes

- Follow the existing project structure, file organization and code style; don't rewrite unnecessarily.
- Language selection must cover all visible UI text (static and dynamic), not just buttons.
- If possible store the user's preference in the browser and update the page's `lang` attribute according to the chosen language.
- After the change, run the project's existing build/test commands if any and verify.

## Browser usage (all chats)

- If Chrome is open, **don't close it**; leave tabs, windows and sessions as they are. Whatever the current state is, keep it.
- If you need to do something in the browser, do it **in your own new tab**; when done, close **only that tab**.
- Don't navigate, close, refresh, or redirect the user's tabs. Don't touch them unless there's an exception (error, frozen page, explicit user request).
- If Chrome is closed, no need to open it; don't start the browser on your own unless the user asks otherwise.
