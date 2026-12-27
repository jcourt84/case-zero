# Case Zero V13.0 — Complete Gameplay Edition
## Release candidate

Case Zero is an original fictional detective simulation. V13 is the final planned major gameplay expansion; it builds directly on V12's working visual redesign, scene examination, interviews, academy and case synthesis. It retains all twelve authored cases, procedural and custom investigations, the living city, existing career scoring, previous functionality and local save format. V14 is proposed as a release-readiness and bug-fix update rather than a new gameplay expansion.

## Install or upgrade (Windows / VS Code / GitHub Pages)

1. Open V12 at your usual address and choose **Saves & settings → Export complete backup**. Save open notes/forms first. Keep this JSON privately and copy your existing project folder to a separate backup location.
2. Extract the ZIP and copy **all its contents** into the existing Case Zero project folder, replacing matching files. Keep `index.html`, all JS/CSS files and `assets/` together. Do not commit your private backup JSON to GitHub.
3. Open the existing project in VS Code. Open `index.html` using Live Server (or the same method you used for V12) and press Ctrl+F5. Keep the same origin (address and port) and browser profile to retain local progress.
4. Confirm existing records are present. If you have moved to another browser or origin, use **Saves & settings → Import save or backup**, select the V12 export, and confirm the preview. Keep your original V12 backup until the upgrade is verified.
5. Test the checklist below. When ready, commit and push the project files in GitHub Desktop. GitHub Pages serves the static files without a backend. Keep the existing URL if applicable; local preview and the published address have separate browser storage.

No packages, paid APIs, accounts, server backend, or external network resources are required to play. No new software installation is required for existing players. Node is optional for developer tests only.

## New gameplay

### Digital evidence lab
- Open an investigation; in its independent records section, complete the existing scoped authorization and retrieve the record.
- The **Digital evidence lab** in the case workflow unlocks a three-record fictional extract packet after retrieval. Search and select records, review their source and phase, document their limitations, assign a review status, and optionally link a known observation, report or recorded account. All three records must be reviewed and an analysis saved for the step to be marked complete.
- Save an analysis summarizing the packet's limits and conflicts, then use existing case synthesis to connect evidence. Twelve authored cases have individual packets, while generated and custom investigations use a consistent generic metadata template around their authored finding.
- This is a fictional records interface, not real phone extraction, account access, hacking, surveillance or an external database. Supplemental rows add provenance/context, not new decisive evidence. The original evidence and scoring mechanics remain unchanged.

### Case conference and disclosure
- In **Case conference**, review the four documentation checks covering original review prerequisites, digital packet review, disclosure and a competing explanation. This is an optional documentation exercise and never changes original scoring.
- View every known source, save disclosure status and a review/limitation note. A disclosure concern stays visible and does not remove evidence. Record a simulated conference assessment, and update it after the investigation changes.
- Continue to the original prosecutor or final recommendation screen. The conference judges whether the documentation is complete, not whether somebody is guilty or whether real legal requirements are satisfied.

### Post-case review hearing
- Submit the final recommendation normally. The result page links to the new mock hearing beneath the original outcome. Four review questions can be retried with feedback and completed by selecting a documented source (or identifying that none are available) and recording the scope/limitations.
- The hearing shows the recorded outcome and current documentation readiness. V13 records the actual recommendation for future review; older case results are retained without inventing a recommendation.
- Export a case review JSON containing documented material, written assessments and the original result.
- These are procedural practice questions, not trials, actual legal determinations, sentencing, or new career penalties/bonuses. No verdict or sentence is generated.

### Professional development
- Open **Career** to see rank progress, a retained-file career overview, active and closed case history, and development tracks. Set a focus, then claim a certificate once its goal is met.
- Tracks: review a complete digital packet in a career file; document three collected career evidence items; complete a career-file hearing; complete the six academy lessons.
- Standalone, challenge and training cases are excluded from the career-file goal counts. Academy completion is separately eligible. Claimed certificates persist and are purely fictional milestones, not professional credentials; original XP, rank gates and city reputation do not change.
- Export your professional record as JSON. Metrics use retained files rather than reconstructing missing/deleted historical records. Existing XP and history remain intact.

### Presentation, persistence and privacy
- Original AI-generated department photography (digital lab, hearing chamber, supervisor office, and archive) is bundled as a compressed 139 KB WebP atlas. The new panels adapt to the existing dark/light styles and narrow-screen layout.
- New data is per investigation or career profile, optional for older saves, validated on import. Complete backup includes all original and new fields, recovery and three slots. The original save key and compatible backup envelope are retained.
- The game does not upload progress. Hosting providers may keep ordinary access logs. Manually exported backups may contain private player notes and author solutions; do not publish them.
- All case solutions are concealed during normal play. As with any fully client-side game, a person inspecting the source or author data can discover answers. No encryption or server-side spoiler protection is claimed.

## Consolidated testing checklist

Record Passed/Failed and use a fresh browser profile as well as a copy of your existing progress. Do not overwrite the original V12 backup during testing.

### Upgrade and visual experience
- [ ] Existing V12 progress appears: profile, XP, city reputation, unlocked ranks, achievements, custom cases, multiple active/parked files, academy progress, notes, collected items, interview transcripts, board connections, and save slots.
- [ ] Dashboard identifies V13.0; all navigation and case workflow tabs open, including new Digital evidence lab and Case conference.
- [ ] All original twelve cases, procedural/custom cases and city locations launch. No solution is shown before normal case closure.
- [ ] Dark/light, larger text, reduced motion, keyboard focus, responsive/mobile menu, scrolling, and new department imagery work.
- [ ] No console errors, broken images or excessive laptop CPU/fan usage.

### Digital investigation
- [ ] New lab initially locked. Authorizing without retrieving does not unlock it.
- [ ] Retrieve independent record; three packet records appear. Search by source/type, clear search, switch records.
- [ ] Save status, review note and comparison link. Edit an existing review without creating a duplicate.
- [ ] Only recorded sources can be linked. Save analysis; all completed reviews plus analysis mark step complete.
- [ ] Refresh, switch between active files and return; each file retains its own record notes.
- [ ] Repeat with a procedural/custom case; use generic packet without changing original authored result.

### Conference and post-case review
- [ ] Conference shows missing prerequisites on a new file, with no solution hints.
- [ ] Review each known source and flag a concern; source remains in evidence. Save and update conference.
- [ ] Add competing explanation in synthesis and complete digital review, disclosure and original requirements; confirm checklist updates.
- [ ] Original prosecutor and final recommendation controls still work. Complete one career case and verify original score/XP.
- [ ] Open mock hearing on closed file, retry incorrect response, answer four questions, choose source and record reflection.
- [ ] Hearing completion persists and never awards duplicate XP or changes the original result/reputation; an older V12 closed file remains reviewable.
- [ ] Export case review JSON and verify notes and outcome.

### Career development
- [ ] Career panel shows retained case records and rank progress. Set a focus, refresh, verify persistence.
- [ ] Complete goal, claim certificate once, refresh and verify it is earned; incomplete goals cannot be claimed.
- [ ] Practice cases do not grant career track progress. Academy lesson goal works separately.
- [ ] Career export contains actual recorded progress and no unexpected personal information.

### Regression of earlier gameplay and reliability
- [ ] Scene examination: both viewpoints, annotation markers, magnifier/flashlight, photo metadata, notes, custody, collection and duplicate prevention.
- [ ] Interview room: initial accounts, follow-up, evidence questions, authorization, rapport (not a truth measurement), transcript persistence.
- [ ] Lab submissions, analysis activities, surveillance playback, classic scene/interview controls and evidence inventory.
- [ ] Evidence board drag/connect + keyboard controls; case synthesis source comparisons, chronology reordering, competing theory, dossier export.
- [ ] City dispatch, multiple active files, travel, time/weather, partner and specialist unit tasks, cross-case intelligence, reputation and career progression.
- [ ] Academy lessons and guided standalone practice, all game modes, procedural engine, custom case create/import/export.
- [ ] Original case results and original achievements continue to work; no extra career credit for non-career play.
- [ ] All save slots, complete backup export/import, invalid data rejection and recovery; use a copied backup for corruption tests.
- [ ] Desktop/mobile browser, audio settings and downloads work. On GitHub Pages, refresh each workflow and verify relative assets are loaded.
- [ ] A fresh browser can progress through the academy and one complete case without instructions outside the game.

See V12-REFERENCE.md, V10-REFERENCE.md, V9-REFERENCE.md and V7-REFERENCE.md for detailed earlier feature instructions and checklists.

## Automated verification (optional for developers)

From the extracted project folder, with Node installed:

```
node tests/regression.cjs
node tests/regression-v12-baseline.cjs
node tests/regression-v10-baseline.cjs
node tests/regression-v9-baseline.cjs
node tests/regression-v7-baseline.cjs
```

181 automated assertions passed (144 V12/baseline checks plus 37 V13 checks). These include 600 generated-case validations within the baseline suite, original scoring, migration, record gating, disclosure, case hearing, certificate persistence, markup and save validation. The four earlier baseline suites also passed. All JavaScript files passed syntax checking. Detailed test logs are in tests/. The simulated-DOM tests are not actual browser tests. Full browser visual and interaction testing, downloads, audio, mobile, and hosting behavior still require the checklist above.

## Release boundary and limitations

V13 is near-finished, not a certified production release. New procedural systems are deterministic and intentionally limited to authored fictional evidence and educational prompts. The photography is illustrative, not an exact crime scene. The optional conference/record review/hearing and certificates do not alter career scoring; no live criminal-intelligence database, digital extraction, real courtroom verdicts, sentencing, AI-generated real-time dialogue, multiplayer, or backend is added. No real legal/forensic advice is provided. Client-side answer concealment does not protect against source inspection.

User testing of V12 was reported successful; actual V13 browser layouts and interactive behavior were not independently tested in a real browser in this environment. Finish the checklist and record bugs before V14. Retain the V12 project backup and original save for rollback if needed.
