# Case Zero V10.0 — Detective Workspace Edition

V10 is a usability and visual retrofitting of the complete V9 Living City Edition. It keeps the original fictional investigation engine, all 12 authored cases, custom case creator, generated cases, dispatch, city, intelligence, partner tasks, evidence, scoring, career, reputation, and local save format. The update adds a new presentation layer rather than replacing the working game logic. All source files from V9's game and city engines are retained unchanged.

## Install the update (Windows / VS Code)
1. Open the current V9 game using its normal address. Export a complete backup through **Save management** and back up your project folder. Save any unsaved form/notebook edits first.
2. Extract this ZIP into a temporary folder.
3. Copy **all contents** into the existing Case Zero project folder, replacing matching files. Keep the `assets` folder and the scripts at the same relative paths. Do not copy your private save JSON to a public repository.
4. Open `index.html` using the same VS Code Live Server address/browser profile as before. Refresh with Ctrl+F5 if the old appearance remains.
5. The previous `case-zero-v2` save format and slots are unchanged. If the website address or browser changes, import the V9 complete backup using **Saves & settings**. Appearance theme is a separate browser-local preference, not part of the game backup.
6. If you use GitHub Pages, commit and push the project files in GitHub Desktop. Use the same existing Pages URL. No backend, installation, build process, paid API, CDN or account required.

## What changed
- A dedicated **Dashboard** shows current caseload, dispatch, XP, professional reputation, an actionable next step, and department activity. Original photographs and new custom artwork give the workspace a cohesive look.
- A compact, grouped navigation sidebar gives every prior V9 page a clearly named destination. On mobile the sidebar is a collapsible menu, with backdrop and Escape dismissal.
- The case workspace has the case title and documentation progress, counts for evidence, interviews and laboratory reports, and a recommended next action based only on documented progress. The full original workflow is available in the case workflow panel: briefing, scene, evidence, interviews, lab, legal, independent records, surveillance, board, partner, prosecutor, final review, case map and messages. Recommendations are guidance, not a mandatory order or an answer hint.
- The case library now includes title/category/district search plus the existing mode and specialist unit filters. The cards show visual covers, location, type, level, and a clear Open/Resume action. Custom cases retain their export and removal controls.
- Consistent card layouts, headings, typography, buttons, form fields, tables/list rows, notices and status feedback. Narrow screens collapse navigation and the case workflow panel to keep the case content accessible.
- Dark (default) and light themes, clearly visible keyboard focus, reduced-motion support, and larger-text styling. The theme toggle is available at the top and in Saves & settings.
- A new original, locally packaged dashboard background and optimized WebP copies of the existing photo atlases. The original PNGs are retained; the design uses much smaller WebP assets, and no remote image requests. No continuous visual animations or 3D rendering.
- The existing V9 mechanics and scoring are unchanged; no additional crime cases or balancing changes were introduced.

## Where things are
- **Workspace:** Dashboard, Dispatch, My investigations, Case library
- **Westbridge:** City districts, Headquarters, Specialist units
- **Investigation tools:** Intelligence records, Cross-case analysis, Detective partners
- **Career & creation:** Career & achievements, Case generator, Case creator
- **Support:** Field guide, Saves & settings

Click the Case Zero brand to return to the Dashboard. Click the menu button on a phone to open the navigation. If you already have an active case when refreshing, it resumes in the investigation workspace as before. Use the sidebar's My investigations to switch files without discarding progress. Use the Case workflow panel to access the full investigation; on a small screen, expand it to see all steps.

## Verification and test checklist
The source files `engine7.js`, `engine9.js`, `game.js`, `immersive.js`, `edition7.js`, `edition9.js`, `cases.js`, `citycases.js`, `expand.js`, and the original stylesheet compare byte-for-byte with V9.
The Node simulated-DOM test harness passed **100 checks** (including the original 72 V9 checks); V9 and V7 baseline harnesses also pass. The tests cover original gameplay, V7/V9 save migration and restoration, custom case generation, V10 navigation/page output, case search, theme preferences, case workflow and recommended next step. New scripts and asset references were validated; ZIP archive integrity checked.

An actual browser executable was unavailable in the development environment. Thus the test harness cannot certify final screen layouts, actual browser DOM node movement, keyboard focus, mobile behavior, images, audio, canvas, downloads and uploads, or drag-and-drop. Please use this manual checklist before publishing:

### Appearance and usability
- [ ] V10 displays the dashboard with the new background, clear sidebar, four metrics, and department activity.
- [ ] Navigation opens each of the 15 pages; the active destination is clearly marked.
- [ ] Dashboard shows the correct case/dispatch and Continue/Accept buttons work.
- [ ] Case library displays all 12 authored cases and existing custom cases. Search, clear filters, game mode, unit filter and Open/Resume actions work.
- [ ] City and headquarters cards have crisp, correctly cropped imagery and working controls.
- [ ] Dark/light themes remain legible on cards, inputs, alerts, evidence, board and maps; theme persists on refresh.
- [ ] Mobile menu opens/closes, Escape dismisses it, and small screens have no unwanted horizontal scrolling.
- [ ] Keyboard focus is visible; field guide, large-text and reduced-motion options remain available.

### Investigative workflow and V9 regression
- [ ] V9 profile, XP, progress, reputation, custom cases, achievements, dossiers, city, dispatch and slots are intact.
- [ ] Open two cases, switch between them, and confirm evidence and notes remain.
- [ ] Recommended step changes when evidence and interviews are documented; it does not expose the intended answer.
- [ ] Open every workflow section. Collect evidence, zoom/read scene photo, document view, interview, queue and receive lab, authorize and retrieve records, review surveillance, add board links/drag nodes, delegate partner review, review prosecutor and submit conclusion.
- [ ] Final score, case report, career credit and reputation are preserved; practice modes do not affect career.
- [ ] Dispatch accepts/defers, travel/day/night/weather, background labs and partner review, intelligence search and cross-case links work.
- [ ] Generate, create, import/export and validate custom cases.
- [ ] Settings, all three slots, complete save export/import and recovery work; invalid imports rejected.
- [ ] Audio, fullscreen, mobile layout, file downloads and actual GitHub Pages deployment work.

For developer-only tests (no Node needed to play):
```text
node tests/regression.cjs
node tests/regression-v9-baseline.cjs
node tests/regression-v7-baseline.cjs
```
The V9 and V7 archival reference guides describe the unchanged mechanics and earlier versions. This README takes precedence for V10 installation and navigation.

## Limitations
This is a visual/navigation overhaul, not a 3D engine or new case content release. The existing V9 limitations remain: simulated cases and records, generated illustrations, deterministic partners, scripted interviews, local save only, no external services, and solutions visible to anyone who inspects source/author exports. Guidance indicates reasonable next steps without identifying required critical evidence or the authored solution. As before, the game is fictional entertainment and not legal or forensic advice. There was no full real-browser rendering test in the build environment; use the included checklist and report browser-specific issues.
