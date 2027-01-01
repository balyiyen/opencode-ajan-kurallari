# Personal Rules — Placeholder Examples

This file contains **personal / machine-specific** rule examples you may want to add to `AGENTS.md`. Fill in the `<...>` placeholders for your own environment and delete the sections you don't use.

---

## System and permissions (example — fill in for your environment)

- On this machine `<UAC_STATUS>` (e.g. "UAC is off, admin rights are auto-approved"). For actions requiring admin rights: `<ADMIN_METHOD>` (e.g. run directly with `Start-Process -Verb RunAs`).
- Use the Recycle Bin by default for deletions; for things that can't go to the Recycle Bin (registry etc.), back up with `.reg` first.

---

## Google Drive access (example — fill in your path)

- Google Drive is mounted on this machine as `<DRIVE_LETTER>` (e.g. `G:\`); access Drive folders directly via `<DRIVE_PATH>\...`.
- Working folder: `<DRIVE_PATH>\<PROJECT_FOLDER>` (outputs written here sync to Drive).
- If rclone is installed, path: `<RCLONE_PATH>`; if the token is empty, don't use it — the mounted drive is enough.

---

## New chat/project folder rule (example — fill in your path)

- Projects root: `<PROJECTS_ROOT>` (e.g. `C:\Users\<USER>\Desktop\projects`)
- When a new chat/project starts, first check whether that work already has an **existing project folder** in this root.
  - **If yes:** open a new subfolder inside it matching the chat topic.
  - **If no:** create a new project folder in the root matching your naming style, and open a subfolder for the chat topic inside it.
- Don't pick the subfolder name yourself: offer the user 2-3 short suggestions and let them choose (the user may also type their own; if they want, a single folder without a subfolder is also fine).
- **Chat name = folder name:** The chat's name (the OpenCode session title) and the name of the folder the chat is attached to should be the same unless specifically stated otherwise or changed later.
- **If the chat name is changed from the UI:** If the user renames the chat from the OpenCode interface, ask whether they want the folder name changed too; don't rename the folder without approval.
- The chat continues from the newly opened subfolder: move the session's working directory there with `session move`.
- This rule applies to every new chat.
