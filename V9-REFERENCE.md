> ARCHIVAL V9 REFERENCE — V10 installation and new navigation are described in README.md.

# Case Zero V9.0 — Living City Edition
An original browser-based fictional detective simulator. Combines the V8 living-city and V9 investigation/career expansions on top of V7. Runs on static hosting or a local browser; no paid services, accounts, API keys, backend, or runtime installation required. All game progress stays in browser storage.

## Upgrade safely from V7
1. Open your existing V7 installation at its normal address. Use **Save Management > Export complete backup**; keep that JSON privately. Save any unsaved notebook/theory/creator edits separately.
2. Back up the entire existing project folder, preferably to a separate folder or Git commit.
3. Extract this ZIP to a temporary location. Copy ALL extracted contents (including `assets/`, all JS files and `index.html`) into your existing Case Zero project folder, replacing matching files. Keep the root layout intact.
4. Open the project in VS Code. Use your existing Live Server setup, or open `index.html` directly. Direct-file browser storage may differ, so use the same origin (protocol, host and port), browser profile and URL as V7 whenever possible.
5. Refresh (Ctrl+F5 if needed). V9 reads the original `case-zero-v2` local storage key, including V7 profile, XP, career history, achievements, custom case catalog, active case, V7 forensic/interview progress and all three local slots. V9 adopts a legacy active case into one city dossier.
6. If your progress isn't present, use **Save Management > Import save or backup**, choose your old backup, and confirm. V5/V7 raw saves and V7 complete backups remain supported. Older slots migrate when loaded. Export a new V9 complete backup immediately.
7. If storage quota is reached, export a backup before clearing any saved data. Do not downgrade to V7 using a V9 save: V7 does not understand parked dossiers or the new case definitions. Restore the original V7 backup if rolling back.

## Deploy to GitHub Pages
Copy these root files into your existing repository, commit and push using GitHub Desktop. Pages should deploy from main/root. If Pages is already configured, no new settings are necessary. Hard refresh the existing URL. The folder is a complete static site, has only relative assets/scripts, and makes no external requests. Please do **not** publish your personal save JSON or private authored definitions. The included tests are developer tools; no Node or other installation is needed to play.

## What's new
- **Persistent Westbridge**: seven districts plus police headquarters, each with a photographic illustration, visit counter, location and related assignments. Travel advances the city clock by 15 minutes. The previous case-level map retains its own workflow/travel actions.
- **Headquarters**: eight departments route you to actual case or city functions (Detective Bureau, Briefing Room, Laboratory, Records, Evidence Storage, Captain's Office, Cold Case Unit, Legal).
- **Dynamic dispatch**: starts with two offers; as simulated time advances, offers available case definitions every 60 minutes. Accept or defer for 60 minutes. Opening a dispatched career file also marks it accepted. Closing it resolves the offer. No external dispatch.
- **Concurrent investigations**: start several cases without deleting progress. Resume, defer, reactivate or review from Caseload; the currently selected dossier remains the V7 `state.run`, with others stored under V9 city data. Career level increases the open-case capacity (6/8/10). Limit of 60 retained dossiers, including completed cases. Removing a closed dossier requires confirmation and removes its cross-case links; career XP remains.
- **Three interactive partners**: Morgan (interview review), Hayes (evidence/lab review), Chen (record review). Assign a partner and delegate a 20-minute documentation review. Tasks return while working on other dossiers. Reports summarize only already documented progress; partners never automatically collect proof or bypass authorization.
- **Four new authored cases**: three linked Harborline investigations, plus a standalone Internal Affairs investigation. Original eight case definitions are byte-for-byte unchanged. Each new case has evidence, accounts, laboratory reports, a timeline, independent record and supported conclusion. Shared organizations appear in collected evidence; the game never treats shared association as proof of guilt.
- **Intelligence database**: searchable fictional incident reports, documented locations, interviewed persons, collected evidence, lab reports, documented organizations, authorized records, vehicle/property record subsets, and closed dispositions. Undocumented interview/evidence findings and restricted independent records do not appear until unlocked in the respective file. The database stores no real records.
- **Cross-case analysis**: detects the shared organization only after evidence in two different cases is documented. Create links between collected/indexed entries with a reason, review source files and remove hypotheses. No automatic accusation.
- **Photo examination**: zoom the illustrative scene image, see collected-item close-up crops, document overview and collected views and persist the photograph log in each dossier. Marker coordinates are illustrative, not verified objects. Documentation stores references, timestamps and zoom, not separate image files.
- **Career & specialist units**: preserve the V7 XP/rank thresholds and add Sergeant, Lieutenant and Captain, seven specialist units, capacity increases, and reputation. The unit filters cases by type; linked Harborline cases are Interconnected Investigations; Internal Affairs includes the new misconduct case. Reputation adjusts once per career closure based on supported conclusion and documented procedure, not arrests; standalone/training/challenge do not affect reputation. Old completed cases are not retroactively evaluated.
- **Time/weather**: all open case clocks and lab queues progress when you take time-consuming actions, including while parked or deferred. Partner deadlines, dispatch offers and follow-up target notifications use the shared simulated city clock. Day/night changes with clock, weather varies deterministically by day, and the city uses static visual filters. Progress does not advance on wall-clock time or when the page is closed. The timed challenge still targets 150 simulated minutes, including time spent working other cases. Case follow-up targets are informational, not automatic case failure.
- **Environmental ambience**: optional quiet synthesized looping atmosphere, separate volume, muted by default, stops when the page is hidden; click a control to resume. Existing interface tones remain. No audio or imagery streams, timers for weather, or 3D rendering.
- **Save integrity**: V9 backups include all dossiers, case library, links, city, dispatch, career, settings, and three slots. One previous valid autosave remains available. Structural validation covers V7 as well as parked cases/city metadata. Malformed imports are rejected; storage quota cannot be guaranteed with many large custom definitions/slots.

## How to play
1. Open Westbridge or headquarters and accept an assignment from Dispatch. Or open any of the twelve authored files or a custom/generated case in Case Files; use the mode selector.
2. Inspect the scene, document photos, collect evidence, interview people, send items for lab review, authorize records after documenting scope, and add evidence-board connections. This is the familiar V7 workflow.
3. Assign a partner via Partner tab. Delegate a review. You can switch to another case without discarding the current one. Advance time via map/travel, work, wait, or the city controls.
4. When another file has evidence/records, open Intelligence and search by title, name, document type, or organization. Use Cross-case Links to compare records. The source-file button opens that case without losing other progress.
5. Use Legal/Prosecutor and the courtroom practice to review limitations, and submit a supported recommendation. The original scoring system remains intact. Insufficient evidence is a valid disposition. The authored resolution is revealed only after submission.
6. Export a V9 complete backup periodically, especially before loading an older slot, deleting a closed file, replacing project files, or changing browser origin.

## Browser testing checklist (no spoilers)
### Upgrade and baseline
- [ ] Open V7, export a complete backup, back up folder, replace files; V9 loads with twelve authored files.
- [ ] Verify prior name, XP, completed cases, custom definitions, achievements, settings, active case notes, evidence/queue, and three V7 slots. Import V7 complete backup on a fresh origin and verify.
- [ ] Check each original scene in standalone: markers, evidence, custody, interviews/branches, lab activities, scope/authorization, surveillance, board lines and drag/touch movement, prosecutor review, hearing, final score and report.
- [ ] Verify all four modes, generator, creator form/JSON validation, import/export, duplicate case prevention, and tutorial.
### Living city
- [ ] Westbridge shows all eight location cards; travel changes current location, visit count, clock; refresh retains it.
- [ ] Headquarters routes to eight functional departments; case-specific departments require an open file.
- [ ] Dispatch accept/defer works; after 60 minutes new offers appear and deferred offers return.
- [ ] Open two cases, collect distinct items, save notes, switch both ways and refresh; no data lost.
- [ ] Submit lab request in case A; work or advance time in case B; lab report completes in A.
- [ ] Assign partner and delegate review in A, switch to B, wait 20 min; review appears when resuming A.
- [ ] Photo zoom changes scene illustration; close-up available only for collected items; document overview/item, duplicates blocked, photo log persists.
- [ ] Intelligence initially excludes uncollected evidence and unauthorized records. Collect evidence, interview, retrieve scoped records, and search; source links resume correct file.
- [ ] Document the shared organization in two different Harborline case files. A match appears; save a hypothesis; refresh and remove link; association does not imply guilt.
- [ ] Browse all seven specialty filters; open Internal Affairs file. Career rank thresholds and capacity display correctly.
- [ ] Close a career case using supported evidence; original XP and reputation apply once. Incorrect or incomplete conclusions affect reputation appropriately; practice cases do not affect reputation. Closed files appear in Caseload.
- [ ] Advance to night and following day; day/time/weather display changes and persists. Review overdue notification without automatic failure.
- [ ] Enable ambience and change volume; tab switch pauses it. Disable it. Existing tones and reduced-motion/large text settings remain.
### Persistence and deployment
- [ ] Save to all slots, export complete V9 backup, import in separate browser/profile; verify all files, links, dispatch, city, customs and slots.
- [ ] Load a V7 slot, confirm migration; older snapshots intentionally replace newer city progress. Restore complete V9 backup afterward.
- [ ] Try malformed JSON; current state unchanged. Restore previous valid autosave after confirmation.
- [ ] Test desktop and mobile layouts, screen zoom, keyboard navigation, drag/drop, file download dialogs, fullscreen, and browser console.
- [ ] GitHub Pages displays V9 at the same URL, and another browser does not see private local progress.

## Development verification
The V7 source archive was extracted and inspected first. Original `cases.js` and `expand.js` compare byte-for-byte with V7. All original V7 regression checks pass in the baseline harness. The V9 regression harness runs the actual JavaScript logic/handlers in a Node VM with a small simulated DOM. It verifies 600 generated configurations, multiple dossier states, background lab/partner completion, dispatch, photo reference persistence, authorization-index gating, cross-case links, closure reputation exactly once, original scoring, V7 profile/catalog/achievements/active-case migration, legacy slots, V9 backup restore, malformed city data, recovery, and hub screen HTML creation. See `tests/TEST-RESULTS.txt` and `tests/V7-BASELINE-RESULTS.txt`.

For developers only (Node not needed to play):
- `node tests/regression.cjs`
- `node tests/regression-v7-baseline.cjs`

**Real browser validation was not completed** because the local Chromium executable is unavailable in this environment. The harness is not a real DOM and cannot certify visual layout, actual drag/drop, sound playback, browser download dialogs, mobile layout, or published Pages behavior. Use the checklist above.

## Important scope and limitations
The city is a persistent interactive location/card interface, not freely walkable 3D terrain. Locations route to case and department gameplay rather than simulating independent resident behavior. The four new cases are authored fictional, and the other additional cases use the existing deterministic generator/custom authoring. Interconnected investigations currently use explicitly documented shared entities and manually recorded hypotheses; not a general-purpose crime prediction or evidence graph engine. No live CCTV, actual forensic processing, real court, real police data, online AI, real-world surveillance, or jurisdiction-specific legal guidance. Photo captures are metadata references to illustrative generated photographs, not real evidence photographs. Partner reports are deterministic documentation summaries. Weather and time are simulated, not live. Promotions change rank and concurrent case capacity; they do not introduce command-system or NPC management. Cases can reference the same fictional organization without implying a shared perpetrator. All answers exist in client-side source and author exports (as in V7); ordinary gameplay hides them until case submission. Saves are local and not encrypted, tamper-proof, synchronized or guaranteed against browser clearing. All criminal justice mechanics are simplified for entertainment/education, not professional/legal advice.
