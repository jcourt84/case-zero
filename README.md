# Case Zero — Public Release Edition (V14.0)

**Every clue. Every question. One investigation.**

Case Zero is a free, original, browser-based fictional investigation simulator from **NorthStar SiteCraft**. Explore Westbridge, document evidence, work through interviews, test competing explanations and prepare a defensible recommendation. Choose an authored case, procedural investigation, or custom case. All twelve existing authored cases and the V13 gameplay systems are included.

## Play or upgrade

No account, backend, paid service, package manager, or new installation is required. Open the site in a modern desktop or mobile browser.

### Upgrade from V13 (recommended)

1. In the existing game, open **Saves & settings → Export complete backup**. Keep the JSON privately and make a separate copy of your V13 project folder.
2. Extract the V14 ZIP. Copy **the contents of the extracted folder** into the existing Case Zero repository/project folder, replacing matching files. The root must contain `index.html`, `.nojekyll`, JS/CSS scripts, and `assets/`.
3. Open the existing project in VS Code and use Live Server at your normal address/port. Press **Ctrl + F5** to bypass cached files.
4. Confirm that the same browser and address retain your history. Returning players bypass the new welcome screen automatically; use the Case Zero logo or **Welcome** to see it. If changing browsers or web addresses, import the V13 complete backup from **Saves & settings**.
5. The two legacy PNG atlases (`assets/city.png` and `assets/westbridge.png`) are no longer referenced and have been excluded from V14. You may remove only these two obsolete files from the upgraded repository after verifying that the WebP assets load. This is optional.

### First-time players

- **Start guided investigation** opens a training case, without career XP.
- **Detective academy** includes six interactive lessons covering evidence, reasoning, interviews and review.
- **Case library** offers career, standalone, guided training, and timed challenge modes.
- The **case workflow** suggests next steps and includes expandable help. Save notes and forms before leaving a step.
- Progress is saved automatically in local storage when game actions are recorded. Use **Save management** to make portable backups.

### Publish to GitHub Pages

1. Complete the release acceptance checklist in `RELEASE-CHECKLIST.md`. Test both fresh and existing saves. This package has not been deployed to your GitHub repository.
2. In GitHub Desktop select your Case Zero repository and make sure changes appear in the **Changes** tab. Confirm you copied the files into the correct root rather than a nested folder. Do not commit any personal save JSON or private backups.
3. Enter the commit summary **Release Case Zero V14.0**, commit to main, then **Push origin**.
4. If Pages is already configured, retain the existing publishing location and URL. If setting up Pages for the first time, in the repository's Settings > Pages choose deployment from your branch and the folder containing index.html (usually main / root).
5. After deployment succeeds, open the actual live address in a new browser tab and a private window. Verify the welcome, app navigation, case workflow, assets, mobile layout and save management.
6. The Open Graph social graphic is bundled at `assets/social-card.png` (1200 × 630). Replace the relative `og:image` value in `index.html` with the **actual full HTTPS address** of that file on your published site. Optionally add an `og:url` and canonical link pointing to your actual public URL. No URL is guessed in this package. Preview generation depends on each platform's crawler/cache.
7. Once the public release is verified, add Case Zero to your NorthStar SiteCraft portfolio using the actual published URL and the cover graphic.

## What V14 changes

- Cinematic first-run welcome screen with original AI-generated photographic artwork, short entry paths, guided case and restore options.
- Existing-player resume, a Welcome navigation link, contextual assistance on all active investigation steps, keyboard focus handling on re-render, mobile navigation drawer focus handling, and larger touch controls in selected dense investigation screens.
- About, Privacy and Credits sections, footer navigation, loading/runtime error alert, release title, favicon, social card and page metadata.
- Local save health checks for autosave, previous recovery, and three slots; a diagnostic export of unreadable/raw saved data and advisory if another tab changes the current autosave. Diagnostics stay in the browser. A small write test only checks that the browser accepted that test; it is not proof that a large backup will succeed.
- Backup filename updated to V14; the original compatible save envelope, storage key, case data, career scoring and earlier gameplay engines are preserved.
- Compressed original WebP atlas assets replace unused PNG versions to reduce package size. Existing browser audio is unchanged; no music or network dependency added.

## Existing gameplay retained

- Living city, dispatch, headquarters, districts and specialist units; multiple concurrent case files, detective partners and custom case creation.
- Interactive scene examination, photographic log, forensic activities, voluntary interviews, simulated authorization, digital evidence, surveillance, board and synthesis tools.
- Prosecutor review, simulated post-case hearing, career milestones, academy, achievements, settings and local save management.
- Twelve authored cases, deterministic procedural case generator and custom JSON import/export.

More detailed mechanics are documented in the V13, V12, V10, V9 and V7 reference READMEs.

## Privacy, content and limitations

All cases, people and Westbridge organizations are fictional. Criminal incidents, conflict and references to injury may appear; visuals are non-graphic. Game procedures are simplified, not actual forensic instruction, police training or legal advice.

Progress, notes, names and preferences reside in your browser. The game does not upload case data or use tracking scripts; a website host may retain ordinary access logs. Clearing site data, moving to a different address, using private browsing or changing devices may make progress unavailable. Keep your own backups. Shared author files and complete save exports can contain unrevealed answers and personal notes.

The game is client-side: answers are concealed during ordinary gameplay but visible to anyone inspecting the code or author file. Photographic environments are illustrative and AI-generated; not precise real-life evidence. The procedural engine, interview, lab, digital and mock hearing systems are deterministic fictional activities, not live AI conversation or real-world databases. Case closure and career scoring are the original simulated metrics. There is no real verdict or sentencing simulation.

The new cross-tab message is advisory, not a locking/merging mechanism. Use one active game tab at a time. The damaged-save export is a private diagnostic file, not a directly importable backup. A compatible complete save backup is the recommended recovery method. The game has no server account recovery, automatic cloud backups, or cross-device synchronization.

## Verification

V14 passed 209 integrated automated checks (181 inherited checks plus 28 release-specific checks), as well as all five previous baseline test suites. These cover logic, simulated DOM rendering, 600 reproducible generated cases, save validation, earlier gameplay functionality, welcome routing, recovery checks and V13 migration including closed case records, XP, hearing and certificates. JavaScript syntax, static asset references, and ZIP integrity also checked.

The development environment's Chromium executable was unavailable. The real browser smoke test could not start, so actual browser appearance, mouse/touch/keyboard behavior, accessibility, audio, actual downloads and deployment compatibility still require manual acceptance testing. This is a public-release **package**, not proof of a completed deployment.

Developers can optionally run with Node:
```
node tests/regression.cjs
node tests/regression-v13-baseline.cjs
node tests/regression-v12-baseline.cjs
node tests/regression-v10-baseline.cjs
node tests/regression-v9-baseline.cjs
node tests/regression-v7-baseline.cjs
```
The optional `tests/browser-smoke.cjs` requires Playwright and a working Chromium installation, only for testing, not gameplay. Set CHROME_BIN to a local Chromium executable if needed. Logs are under tests/.

## Rollback
Keep the original V13 directory and complete JSON until V14 has passed your real browser checks. If a problem appears, restore the previous files and, if necessary, import your original private V13 backup. Do not use a newer test save to overwrite your only previous backup.

See `RELEASE-CHECKLIST.md` for the launch acceptance process.
