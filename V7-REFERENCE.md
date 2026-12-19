> ARCHIVAL V7 REFERENCE: For V9 installation and behavior, use README.md instead. The following is the original V7 guide.

# Case Zero V7.0 — Unlimited Investigations Edition

A free, original fictional detective simulator for browser play. Combines the proposed V6 and V7 systems with the existing V5 foundation. No account, API key, server backend, downloads beyond this ZIP, or paid service is required. All game data and generated investigations are stored in the browser.

## Upgrade from V5 (Windows / VS Code)

1. **Before replacing files:** open your current V5 game at its usual browser address. Use **Export save** and optionally save any active investigation into a slot. Keep the JSON somewhere private.
2. Make a copy of your existing Case Zero project folder. Extract this ZIP to a temporary folder.
3. Copy **all extracted root contents**, including the assets folder and new JavaScript files, into your existing Case Zero project folder. Replace the existing index.html, style.css and game.js; keep the complete ZIP contents together.
4. Open the project folder in VS Code. If you already use Live Server, right-click index.html and choose **Open with Live Server**. Otherwise you can open index.html directly in your browser, although local file storage behavior differs by browser.
5. Use exactly the same browser, profile, and origin (scheme, hostname and port) as V5, e.g. the same Live Server URL. The original `case-zero-v2` storage key and slots are retained. The upgrade reads the existing profile, XP, career history, active investigation and V5 settings. Different origins have separate storage; if your progress is missing, use the V7 Save Management import function with your V5 JSON backup.
6. Check your profile and existing case progress. Export a fresh **complete backup** (state + three slots) immediately.

## GitHub Pages

Copy the root files into your existing repository; commit and push using GitHub Desktop. In the repository settings, configure Pages to deploy from the main branch / root (if already published, no change is needed). Open the existing Pages URL. Hard refresh if the browser shows V5. No build process is required. Files use relative paths and no external calls.

Do **not** commit personal JSON saves or authored cases with private details. All cases are fictional. A visitor's browser data is separate from yours, and this app does not transmit it to a server. Public source contains the case answers, so do not inspect JavaScript or author exports if you want to solve blind.

## What's new

- Cinematic main menu, original generated photographic environments and eight reusable portrait assets. Scene markers are illustrative overlays, not precise object locations in the photos.
- Four modes: Career (XP granted once for supported conclusions), Standalone (no XP), Guided Training (Casual timing and guidance, no XP), Timed Challenge (150 simulated-minute target, no XP, result and achievement track time).
- Deterministic seeded case generation across five fictional scenario families. A generated case is checked for identifiers, references, required facts, valid scene coordinates, and the author-defined solution. Same seed, category and level reproduce the same case. Up to 150 additional cases are supported in the local catalog.
- Investigation creator with editable fields for title, type, difficulty, briefing, people, evidence, lab findings, independent record, timeline, critical evidence, resolution and debrief. Advanced JSON editor allows 2–5 people, 2–8 evidence items and 1–12 timeline entries. Case imports are structurally validated; author files deliberately contain the answer. Export and import only fictional content.
- Four additional follow-up questions per person unlock from initial interview, clarification, evidence collection and independent records. The scripted reply depends on documented progress. Original interview answers and V5 evidence presentation remain.
- Lab activities: source matching and interpretation exercises after a report is ready. Incorrect answers may be retried. Original laboratory credits and simulated queue timing remain.
- Surveillance event reconstruction: after scoped independent records retrieval, use play, pause, previous/next, slider and bookmarks on a three-frame timeline reconstruction. No real camera access or actual footage.
- Prosecutor review: six documentation checks followed by three mock hearing questions. No correct suspect is disclosed before final recommendation. This is educational gameplay rather than a real legal standard.
- Evidence board with visible connecting lines, desktop drag/drop, keyboard/touch movement and position reset. Links remain hypotheses, not evidence.
- Career achievements, six-step tutorial, interface volume and sound preference, larger text, reduced-motion preference, full-screen control.
- Save import checks, automatic previous-valid snapshot, three retained local slots, complete backup including current catalog and slots, support for original V5 raw JSON. Recovery is one previous autosave, not full historical versioning.
- Existing eight authored case data files remain byte-for-byte unchanged. Existing map, phone, forensic queue, legal justification, notes, theory, evidence custody, scoring, original case report and difficulty modes are preserved.

## Typical play sequence

Choose a file or generate one and add it to case files. Open an investigation. Read the briefing; visit scene and collect evidence. Interview witnesses, review limitations, present relevant items, and try branches. Submit collected evidence to the lab and advance time. Use Legal to save a scoped justification, then authorize and retrieve independent records. Review event reconstructions. Organize the board and write an alternative explanation. Check prosecutor review and complete the mock hearing. Submit a final recommendation; only then is the authored solution displayed. You can submit without passing prosecutor review; it is an optional documentation exercise and does not replace the original score.

## Manual acceptance checklist (no spoilers)

Use a disposable standalone or training run first, then check career migration.

- [ ] ZIP extracts, V7 homepage loads, all eight original case files listed and original photos load.
- [ ] Existing V5 name/XP/completed history/active run, notes, settings, links, custody, queued reports, slots retained on same origin.
- [ ] Resume an active investigation after visiting Headquarters; legacy discard action asks for confirmation.
- [ ] Open each case in standalone; inspect scene markers/list, no duplicate items. Evidence and custody entries appear.
- [ ] Interview each person; initial and clarification answers work; unlocked follow-ups and presented evidence persist after reload.
- [ ] Queue lab reports, advance time, verify credits, completion and both lab activities. Casual training timing immediate, Expert delays and dims markers.
- [ ] Save legal scope, authorize after at least two items, retrieve independent record; no premature retrieval.
- [ ] Map travel advances time; phone reflects report queue and authorization.
- [ ] Surveillance unavailable before record; after record use play/pause, slider, frame stepping and bookmark; no footage or solution presented.
- [ ] Board connection visibly draws across cards; drag cards and use movement buttons; refresh, remove link, reset positions; notes and alternative theory save.
- [ ] Prosecutor checklist reflects missing documentation; complete prerequisites, request review, retry incorrect hearing answers; check all three accepted answers.
- [ ] Final recommendation needs selection and confirmation; score/report work; no solution shown until submission. Career XP awarded once on a supported result; standalone and training do not award XP.
- [ ] Timed challenge starts at 150 simulated minutes; travel, collection and waiting reduce remaining time; result records whether deadline met.
- [ ] Generate using a seed, add to library, refresh, open generated case. Repeating identical seed/category/level yields duplicate-ID warning. Generate various categories; play to completion.
- [ ] Author a case using the form; validate, save and play; use advanced JSON if needed. Invalid references, HTML markup and duplicate IDs rejected. Export via author-mode warning, import in another browser; verify catalog saved.
- [ ] Achievements unlock, tutorial navigation works, preferences persist. Enable interface sound, change volume and test; larger text and transitions toggle.
- [ ] Save to three slots, load one, export full backup, import into another browser. Verify catalog and slots; reject invalid JSON without replacing progress. Recovery button restores previous valid autosave after confirmation.
- [ ] Fullscreen, mobile width and desktop keyboard navigation; test board touch controls and photos. Check Chrome DevTools Console for errors.
- [ ] GitHub Pages shows V7 at same URL, and visitors do not see your local progress.

## Verification performed during development

`node tests/regression.cjs` is an optional developer-only test using a DOM stub, not required to run the game. Automated checks passed: eight original cases, menu spoiler exclusion, 600 deterministic configurations, invalid critical references and markup, duplicate collection, branch interviews, queued reports, lab interpretation, authorization/records, surveillance bookmarks, board links, prosecutor review, hearing, legacy scoring, achievements, challenge/training modes, generated case persistence, slot restoration, V5 save migration, damaged-primary recovery and invalid-save rejection. JavaScript syntax checks and ZIP integrity checks were also run.

A full real-browser test could not be completed in the build environment: the Chromium executable was unavailable and the separate browser could not reach the local test server. Therefore actual drag/drop visuals, layout on devices, audio, playback controls, file dialogs, fullscreen and Pages deployment remain manual tests, not confirmed passes.

## Limitations and design decisions

Procedural content is deterministic and template-based, not live AI or unlimited novel stories. Validated means schema and dependency checks, not a guarantee that user-authored narrative facts are logically or legally correct. Case library is capped at 150 additional cases to limit browser storage; export an author file before removing a saved case. A loaded slot includes its catalog snapshot, and restoring an older slot can replace later catalog additions; export a complete backup to keep them. Case data and answer are readable by anyone inspecting browser source or author files. Solutions are not encrypted or tamper-proof.

Pictures are original generated illustrations reused as needed; portraits are stable per case but shared across cases and are not used for scoring. Surveillance is a simulated event-card playback using still scene illustrations, not actual recorded video. Forensic activities are simplified interpretation and source-matching exercises, not actual lab methods; interviews are scripted and not a free-text AI conversation. The court review is educational procedural practice, not a formal trial or simulation of jurisdiction-specific law. Timed challenges use in-game time, not wall-clock time; reminders and waiting advance the simulation. Audio consists of optional synthesized interaction tones, not a soundtrack. No cloud sync, login, multiplayer, paid API, real evidence processing, or external record access. Local saves can be removed by browser settings, so regularly export backups.
