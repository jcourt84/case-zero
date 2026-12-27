# Case Zero V14.0 — Release acceptance checklist

Test locally first, then repeat the public URL checks after deploying. Make a private V13 backup and project folder copy before testing. A private browser session is useful for the first-time experience; export before closing it if you want to keep the progress.

## 1. Upgrade and welcome
- [ ] V14 loads with new title, favicon, cinematic welcome, studio footer, no loading/runtime error banner.
- [ ] Fresh browser starts on Welcome; guided investigation starts training, independent of career XP.
- [ ] Academy, case library and headquarters buttons work; welcome can be reopened with logo.
- [ ] Returning V13 player sees their preserved active file or desk, not a forced reset. V13 profile, XP, career history, academy, custom cases, archived/active files, achievements, certificates, post-case hearing and slot contents remain.
- [ ] All twelve existing authored cases available; procedural/custom create and import/export work.
- [ ] Saved case, note, evidence and record progress survive refresh, switching cases and relaunch.
- [ ] Light/dark, large text and reduced motion settings work; the welcome is still readable.

## 2. Full investigation
- [ ] Complete a guided case as a first-time player without external instructions; contextual help opens and does not disclose solutions.
- [ ] Start and complete a career case. Both photographic views and annotations display; evidence collection, notes, custody, and duplicates behave correctly.
- [ ] Interview accounts, clarification, lab queue and interactive activities work; clock and evidence limits remain as expected.
- [ ] Legal authorization, retrieved records, digital lab search and review, surveillance playback and bookmarks work.
- [ ] Evidence board visual connections, keyboard/touch movement, notebook, synthesis, comparison, timeline reorder and competing explanation work.
- [ ] Case conference, disclosure, prosecutor checklist, recommendation, score, post-case hearing and career development goals work.
- [ ] Original score and XP awarded once; practice modes do not inflate career XP.
- [ ] Multiple investigations, dispatch, partner, specialist unit, intelligence, city locations, time/weather, activity and consequences work.
- [ ] Open closed-case reports and verify the authored solution is concealed during normal open play.
- [ ] Complete one procedural case and one custom case; generated case validation and custom import/export still work.

## 3. Save recovery and privacy
- [ ] Local save health shows available storage and the state of each slot.
- [ ] Three slots save/load, complete V14 backup filename and JSON export/import work; original V13 JSON import works.
- [ ] Corrupt *a test copy* only: invalid data should be rejected; previous valid autosave recovery or a clean backup restores progress.
- [ ] Open a second test tab, save in it, verify the first tab displays the advisory; close older tab and continue in one tab. No merge or conflict locking is promised.
- [ ] In a test profile, verify privacy and credits navigation; no hidden account or backend needed.
- [ ] Export unreadable diagnostics only from a test profile if needed; do not attempt to import the diagnostic file as a complete backup.

## 4. Visual, accessibility, performance
- [ ] Desktop Chrome/Edge normal zoom and 125–200% zoom: readable headings, no overlapping controls, no unintended clipping.
- [ ] Phone (portrait and landscape): no horizontal overflow on welcome, case library, evidence board, digital lab or settings. Menu drawer opens/closes and does not cover active content after selection.
- [ ] Touch controls, form labels, buttons, keyboard Tab and visible focus work; Escape closes drawer; screen reader announces key controls. Test the keyboard board controls.
- [ ] All images load; new social preview graphic and favicon are correct.
- [ ] Audio can be enabled/disabled, ambient sound stops when hidden, simulated surveillance playback stops upon leaving.
- [ ] No console errors, missing assets, increasing memory usage, unexpected fan/CPU load during normal idle and active gameplay. Confirm no new network requests to third parties while playing.

## 5. Public deployment
- [ ] ZIP files copied directly into repo root; index.html and .nojekyll present.
- [ ] No private save, diagnostic export or personal custom case is committed.
- [ ] Commit and push to the intended branch. Wait until Pages deployment completes.
- [ ] Public URL loads in private browsing and on another device; relative JS/CSS/assets work from project subdirectory.
- [ ] Repeat first-time play, saves, mobile navigation, About/Privacy/Credits and at least one full case at public URL.
- [ ] Set absolute Open Graph image URL to the deployed asset; test share preview if supported.
- [ ] Preserve known-good V13 backup and list remaining issues. Do not call the release accepted until the real browser checks pass.
- [ ] Add verified release URL to NorthStar SiteCraft portfolio.
