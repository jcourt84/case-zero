# Case Zero V12.0 — Advanced Investigation Edition
## Near-release candidate

Case Zero is an original fictional browser detective simulator. V12 combines the planned V11 scene experience and V12 human-behavior/investigation-intelligence upgrades, adds a beginner academy and a structured case synthesis workspace, and preserves the complete V10 visual workspace and all prior gameplay. This is a candidate for private or small-group beta testing, not a fully certified public release.

## Install or upgrade (Windows / VS Code / GitHub Pages)

1. Open your existing V10 game at your usual address. In **Saves & settings**, use **Export complete backup**. Save any current notes/forms before moving on. Keep the backup privately and make a copy of your existing project folder.
2. Extract this ZIP. Copy **all the contents** (not the containing folder) into your existing Case Zero repository/project folder and replace matching files. Keep `index.html`, all scripts/styles, and `assets/` together. Never commit exported private save files or author files containing solutions.
3. Open `index.html` with VS Code Live Server at the same address, port and browser profile used in V10. Press Ctrl+F5 to refresh. Your existing local save key and case definitions are unchanged. No installation, account, package manager, server backend, paid API, or CDN is required.
4. If progress does not appear because you moved to a new URL/browser, go to **Saves & settings → Import save or backup**, select your original backup, and confirm after the validation prompt.
5. Complete the testing checklist below. Once satisfied, commit and push the project files using GitHub Desktop. Keep your existing GitHub Pages URL and open it on mobile too. If the published site has a different address than your local preview, its storage is separate.

To try from a fresh browser, open **Detective academy** and select **Start guided investigation**, or choose an assignment from Dispatch/Case library. This opens a standalone training file with simplified timing and no career credit. The original four game modes remain available.

## What's new

### Interactive scene examination
- Original photographic asset atlas, with two illustrative viewpoints for each supported environment family (shop, archive, station, garage and office).
- Annotations split across both viewpoints so each case has a reviewable set of scene items. Select a marker to reveal its authored observation, then record notes, the documentation status, and the simulated photo entry before collecting and sealing it.
- Normal, flashlight (visual brightness adjustment), magnifier and 1×/1.5×/2× controls. Zoom changes the illustrative background, not the fixed annotations. The accessible annotation buttons are an alternative to the hotspots.
- Viewpoint photo log, item photo metadata, examination notes, custody status and handling-concern flags. The original photographic log and direct collection controls are still available in a collapsed **Classic scene and photographic controls** section.
- Collecting updates the original inventory/custody and scoring. Duplicate collection does not consume time; examination and collecting advance simulated time by 2 and 5 minutes respectively. Documentation status is player-reported, not a real forensic determination.

### Interview room
- Dedicated person selector with original local portrait illustrations; voluntary accounts, clarification, source limitations, and follow-ups for each collected evidence item.
- Independent record questions unlock after the record has been authorized and retrieved. Branch replies use established case text; the transcript persists within each file.
- A conversation rapport indicator responds to neutral questions, leading-question practice and acknowledgment of uncertainty. It is expressly not a truth/deception indicator and has no guilt or scoring effect.
- Initial accounts and clarifications update the same legacy interview flags used in scoring. The original interview cards, evidence presentation, and branch controls are retained in **Classic interview and follow-up controls**.

### Case synthesis & timeline
- Open **Case synthesis & timeline** in the case workflow under Analyze. The source ledger shows only already-collected observations, returned lab reports, recorded accounts and authorized retrieved records.
- Compare two different documented sources; annotate Supports, Conflicts, Unclear or Context only, with reasoning. Duplicate source pairs are blocked; remove to revise.
- Add, reorder and remove timeline events with source, time/phase, confidence label and description. Player-authored chronology is not automatically verified.
- Save a working explanation, competing explanation and limitations. The competing explanation fills the original board theory if blank, without overwriting any existing theory. Documentation quality indicators appear at prosecutor review and final review without changing the original score.
- Export a JSON dossier of documented material, progress and your analysis. Exporting a still-open case does not include the authored resolution. The existing closed-case review and report remain available.

### Detective academy
- Six self-paced interactive lessons: scene documentation, custody, interview approach, forensic limitations, independent corroboration, and ethical case review.
- Immediate explanatory feedback, retry incorrect answers, persistent completion record, no career XP awarded.
- A guided investigation shortcut; classic field guide remains.

### Release polish
- All V10 dark/light appearance, responsive navigation, field guide, settings and original 12 authored cases.
- Existing procedural and custom case systems still work with the new workflows.
- No external network dependencies. New scene asset WebP is ~222 KB; optimized photo atlases loaded by CSS total less than 1 MB. Original V9 PNG assets retained for reference; not fetched by the new views.
- Existing local save, three slots, recovery keys, complete backup format, and validation preserved. V12 fields are optional for older saves and validated on import/restore. Backups use the V9-compatible envelope with a V12 filename, containing all V12 data, plus slots.
- Player-specific case and academy data is saved locally. The site does not upload case progress; a hosting provider may maintain ordinary access logs. Any JSON you manually share may contain private user notes and, for complete game saves containing custom cases, authored solutions.

## Consolidated regression checklist (before publishing)

Record Passed/Failed for each item. Test with both a copy of existing progress and a fresh/private browser. Restore from a backup rather than deleting your live save. Developer-only tests below are optional; players do not need Node.

### Upgrade, navigation and visuals
- [ ] V10 backup imported; profile, XP, completed cases, city reputation, custom catalog, active/parked files, evidence, interviews, notes, slots and achievements retained.
- [ ] Dashboard shows active file, assignment metrics, guidance and introductory academy link for new players.
- [ ] All 16 navigation destinations open; all 15 case workflow sections open, including Case synthesis.
- [ ] Light/dark, larger text, narrow-screen menu and workflow, keyboard focus and reduced motion remain readable and usable.
- [ ] Scene atlas displays distinctly different viewpoints with no clipping of buttons.
- [ ] CSS assets load at the same relative path on GitHub Pages; console has no errors.

### Advanced scene and interview
- [ ] Open a case. Inspect first annotation; observation appears; log note, status and photo; collect & seal.
- [ ] Switch to alternate viewpoint, inspect its items, change visual tools and zoom; log both views. Duplicate collection and photo entries are blocked.
- [ ] Evidence inventory and lab submission reflect the collected item; examination note, custody status, and photo metadata survive refresh and switching files.
- [ ] Open interview room. Initial and clarification questions unlock in order. Collected evidence unlocks individual follow-ups. Unauthorized independent record is unavailable.
- [ ] Leading-question practice lowers rapport; acknowledgment of uncertainty improves it. Neither change identifies guilt.
- [ ] Classic photograph and interview controls remain accessible and functional.

### Synthesis & education
- [ ] Source ledger begins empty. It includes only documents known at the current point of play.
- [ ] Compare two different sources; duplicate or same-source comparisons rejected; remove a comparison.
- [ ] Add two events, change their order, remove one, save all three assessment fields. Reopen case and refresh to verify persistence.
- [ ] Export dossier; open JSON and confirm there is no unrevealed explanation or undiscovered source.
- [ ] Quality panel displays documentation counts and handling concerns; original scoring still works.
- [ ] Answer all six academy lessons; incorrect can retry, correct locks completion once; academy survives reload and no career XP added.
- [ ] Academy guided training opens/resumes an existing training file; original mode choice works.

### Full original gameplay
- [ ] All twelve authored cases launch, including earlier eight cases; case search and unit filter work.
- [ ] Generate a case, author a custom case, validate and export/import, then play with new scene and interview panels.
- [ ] Evidence collection, custody, queued labs, activities, scene photo logs, incident records, independent-record authorization and surveillance playback work.
- [ ] Drag and connect evidence board nodes; keyboard movement, notes and alternative theory work.
- [ ] Partner assignment/delegation, cross-case intelligence search and connections, multiple investigations and dispatch work.
- [ ] Travel, advance time, weather/day/night, deadlines, background tasks and reputation work.
- [ ] Prosecutor checklist, mock hearing, final recommendation, result report, achievement and one-time career XP still work. Training/standalone/challenge do not grant career credit.
- [ ] Each of three slots, complete export/import including custom cases and academy, and recovery work. Invalid JSON/advanced record references rejected without replacing progress.
- [ ] Fullscreen, audio, downloads, mobile scrolling, and no excessive CPU/fan usage on laptop.

## Developer verification

Run from the extracted project folder, if Node is available:

```
node tests/regression.cjs
node tests/regression-v10-baseline.cjs
node tests/regression-v9-baseline.cjs
node tests/regression-v7-baseline.cjs
```

The V12 simulated-DOM regression harness exercises the prior 100 V10 checks plus 44 new checks (144 total) covering the advanced UI output, scene documentation, interview branching/rapport, timeline comparisons, validation, backup slots, reload, training and V10 save preservation. It also validates 600 reproducible procedural cases. No additional packages required. Baseline V10/V9/V7 tests also pass. The new extension attaches to V10, while V7's validator is extended with optional V12 validation; the original game, case definitions, V9 city engine, scoring and V7/V9 mechanics are unchanged.

## Implementation limitations and release decision

- The environments are original AI-generated illustrative photographs shared by environment type, not 3D or pixel-accurate reconstructions. Zoom/flashlight/magnifier are visual controls. Photo logs are metadata, not actual screen captures. Object-specific photos are not fabricated evidence.
- The new interview dialogue is deterministic and limited to the fictional authored records. Rapport is a teaching mechanic and not a measure of truthfulness. The case synthesis and custody checks are player-authored documentation, not expert findings.
- No extra full authored cases, full AI NPC reasoning, live CCTV, real databases, digital phone extraction, judicial rulings, or new career scoring rules are introduced. Those larger V13–V15 concepts are deferred. Existing digital records, mock courtroom, city and career systems remain functional.
- This is a client-only game. Authored answers are concealed in normal gameplay, not encrypted; anyone inspecting the client-side source or author definitions can see them. It is fictional entertainment and general educational practice, not actual legal, policing or forensic instruction.
- Automated logic/markup harnesses are not a real browser. The environment had no runnable browser executable, so final layouts, true DOM controls, drag/drop, actual downloads/audio/mobile and GitHub deployment are unverified. Complete the manual checklist before public release.
- If a release issue appears, retain your V10 backup. Do not overwrite it with a V12 test save. Restore the old project folder and backup if needed.

V10-REFERENCE.md, V9-REFERENCE.md and V7-REFERENCE.md retain prior documented mechanics; this README is authoritative for V12.
