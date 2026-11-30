# Practice Lab 01 verification

## Tests performed

| Area | Method and result |
| --- | --- |
| Stage 1 | Automated Chromium run opened evidence out of order, verified the count, and checked the Continue gate. Back preserved examined evidence. |
| Stages 2 and 4 | Automated browser runs verified all ten correct classifications, a rejected placement for each card, preservation of existing correct placements, return of rejected evidence, empty-selection guidance, and completion gates. Stage 4 displayed category names with definitions omitted. Hints after incorrect placements supplied evidence-specific guidance on request. |
| Stage 3 | Automated tests exercised the four unchanged choices and the successful trigger replacement. Both accounts retained their respective trigger text, and the new board displayed one changed and four unchanged entries. |
| Navigation | All stages completed. Back preserved explored evidence and rebuilt boards. How to Play opened and closed. Restart cancellation preserved work and confirmation reset the run. Both the debrief replay and the replay after Finish returned to the welcome screen. Finish displayed the Canvas return message. |
| Desktop, tablet, mobile | Complete browser runs passed at 1,280, 768, 390, and 320 CSS px. Automated checks found no horizontal overflow or clipped measured text and verified visible button targets were at least 44 × 44 CSS px. Visually reviewed desktop and mobile welcome screens and the desktop comparison. |
| Input and focus | Keyboard-only Chromium completion used Tab, Enter, and Space. Checks verified focus styling, heading focus on screen changes, Escape and focus return for How to Play, and live-status text following a rejected placement. Native mouse drag-and-drop and simulated touchscreen taps passed. |
| Accessibility styles | Calculated contrast for key text and control pairs. Chromium reduced-motion emulation confirmed cosmetic button transitions were disabled. Checked the presence of readable stage progress text, progress semantics, and the status region. |
| Static hosting | The directory and game worked under a local HTTP subpath resembling a GitHub Pages project URL. The directory link and game startup also worked over `file://`. Monitored runs showed no console errors, failed assets, unexpected external requests, cookies, web storage, or IndexedDB databases. |
| Representative embedding | Completed all stages in titled same-origin and cross-origin test iframes at a 390 px viewport. The cross-origin iframe used `sandbox="allow-scripts"`. Finishing kept the host page URL in place and displayed the return instruction. |

The automated checks used Playwright and Chromium outside the lab's source tree. The contrast calculation and browser checks cover the listed conditions. Visual review covered the identified screens. Screen reader speech, a full automated accessibility rules scan, physical touch devices, Safari, Firefox, GitHub Pages deployment, and the institutional Canvas environment remain to be verified. The 5–7 minute estimate awaits learner timing, and a fresh page load starts a fresh run because progress lives in the current page.

## Instructor acceptance checks

1. Preview the lab alongside the Module 1 overview and confirm the name, instructional language, and debrief align with the course.
2. Ask representative students to complete a first attempt. Check that most finish in 5–7 minutes and that the activity fits the 10-minute target. Observe whether the reduced guidance in Alex's case supports independent reasoning.
3. Run the full activity using keyboard only, a physical phone, and a screen reader such as NVDA or VoiceOver. Check announcements for evidence reveals, incorrect placements, hints, correct placements, and stage changes. Check that dialog focus is contained and returns to its opener.
4. After instructor approval and publication, test the hosted URL and the saved Canvas page in Student View. Check the iframe title, scrolling, device layout, in-frame keyboard focus, the direct link, and the final return instruction. Try Canvas' mobile app if students will use it.
5. Confirm the Canvas placement remains ungraded and requires no submission. Keep the direct link available when offering the embedded view.
