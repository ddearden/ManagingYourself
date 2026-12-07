# Practice Lab verification

## Practice Lab 06 · The Pressure Test

| Check | Result |
| --- | --- |
| All decision sequences | Automated Chrome 158 playthroughs exercised all 27 sequences via the rendered controls at each of 320, 390, 768, and 1,280 CSS px. Each run verified the approved option order, one active selection, feedback and consequence text, the Continue gate, earlier-choice reminders, the standardized professor clarification, and the chronological review. All 27 sequences produced distinct pairs of observations and reached completion and Finish. |
| Review rules | The review uses two tables keyed by earlier and final action IDs. Each table has nine entries. The browser compared the two visible observations to the entries keyed by the actual selections for every sequence. Copy review checked that each observation reflected the selected decisions and described consequences without asserting submission, arrival, supervisor approval, or other unestablished outcomes. |
| Layout and accessibility | All checked screens fit at the four viewport widths without horizontal overflow. Visible buttons and radio cards measured at least 44 × 44 CSS px. Reviewed screenshots of the desktop welcome and 320 px decision screen. A complete keyboard run used Tab, Enter, Space, arrow keys, and Escape. Verified visible focus, heading focus, How to Play dialog focus and return, radio-group names and descriptions in Chrome’s accessibility tree, accessible progress, the live feedback region, reduced motion, and an emulated touch selection at 320 px. Sampled text contrast was 4.77:1 to 11.31:1. Sampled control and focus contrast was 4.15:1 to 6.13:1. |
| Navigation, reset, and session data | Verified the Lab 6 directory link, Restart cancellation and confirmation, Play Again, reload, and the return-to-Canvas instruction. The monitored lab requests used local static GETs. The run detected no WebSockets or script exceptions. Browser checks found empty cookies, local and session storage, IndexedDB, and Cache Storage. |
| Standalone and iframe | All 27 sequences reached Finish from a local file and in a local iframe with `sandbox="allow-scripts"` and an opaque origin. In the iframe, Finish left the host page in place and displayed the Canvas return instruction. |
| Existing labs | All 23 files under Modules 1–5 and `shared-assets/` matched their pre-development SHA-256 hashes in the extracted workspace. Representative Chrome playthroughs opened all five labs from the directory and reached Finish. They covered Lab 1 evidence and both reconstructions, Lab 2 the pause and response builder, Lab 3 both work sessions and the strategy toolkit, Lab 4 both commitment boards, and Lab 5 both action sequences. |

### Lab 6 verification limits

Verification used the local extracted workspace and Chrome. Screen-reader speech, a full WCAG 2.2 AA audit, physical-device testing, Safari, Firefox, learner timing for the 3–5 minute estimate, GitHub Pages deployment, and Canvas Student View remain unverified. The hosted URL and iframe setup are documented in [README.md](./README.md#lab-6-repository-and-canvas-setup) for use after instructor approval.

## Practice Lab 05 · The Reliability Challenge

| Check | Result |
| --- | --- |
| Stage 1 sequencing and feedback | Node evaluated all 6,720 ordered selections of five unique cards from eight. Every selection produced one to four defined, nonduplicated observations. Checks covered work and handoff omissions, delivery and review order, clarification, progress communication, scheduled work, memory, and reminders. The selections produced 372 distinct lists of feedback observations. |
| Stage 2 sequencing and feedback | Node evaluated all 120 ordered selections of three unique cards from six. Every selection produced two or three defined, nonduplicated observations. Checks covered early contact, the cost of waiting, the timing of assessment and renegotiation, and feasible promises. Both assessment-first and contact-first responses received context-specific feedback. The selections produced 40 distinct lists of feedback observations. |
| UI sequence coverage | Chrome 158 exercised all 6,840 sequences through the actual stage controls. Each review opened only after the required number of actions, showed the selected order and readable feedback, and offered an enabled Continue or Complete control. The exhaustive run also attempted duplicate and excess selections and removed actions between reviews. |
| Gameplay and navigation | Chrome 158 completed both stages with representative plans, including sequences with early delivery and delayed communication. Verified duplicate and capacity guards, review gates, reordering, removal, revised feedback, Restart confirmation and cancellation, Play Again, reload, and the Finish return instruction. |
| Responsive layout and access | Chrome 158 completed the lab at 320, 390, 768, and 1,280 CSS px. All checked screens fit without horizontal overflow. Visible buttons measured at least 44 × 44 CSS px. Visually reviewed desktop welcome and sequencing screens and the 320 px review. A full keyboard run used Tab, Enter, Space, and Escape. Verified focus styling and focus after moves, removal, transitions, and dialog dismissal. Checked heading order, ordered-list rendering, unique IDs, ARIA references, progress, button names and descriptions, and live status. Reduced-motion emulation disabled button transitions. The 320 px run included emulated touch taps. Sampled text contrast ranged from 4.77:1 to 8.64:1 and sampled control outlines ranged from 3.79:1 to 4.15:1. |
| Standalone, sandboxed iframe, and session data | Chrome completed the lab from a local file and in a local iframe using `sandbox="allow-scripts"` with an opaque origin. HTTP playthroughs requested only local static files. Checked for external requests, WebSockets, cookies, local and session storage, IndexedDB, and Cache Storage. Reload cleared the current decisions. |
| Existing labs | All 19 files in Modules 1–4 and `shared-assets/` matched their pre-development SHA-256 hashes in the extracted workspace. Representative Chrome walkthroughs began at the directory and reached Finish in all four labs. Paths covered Lab 1 evidence, reconstruction, and the alternate account, Lab 2 reaction, pause, message assembly, and transfer, Lab 3 two work sessions and toolkit, and Lab 4 commitment review and revised capacity comparison. |

### Lab 5 verification limits

These checks covered Chrome and sampled accessibility criteria. Screen-reader speech, a full accessibility conformance audit, physical touch devices, Safari, Firefox, learner timing for the 3–5 minute estimate, and actual Canvas Student View remain unverified. The hash comparison used the extracted workspace baseline. The GitHub Pages address is the expected destination after instructor approval and deployment.

## Practice Lab 04 · The Commitment Challenge

| Area | Method and result |
| --- | --- |
| Commitment and capacity rules | Automated Chrome playthroughs exercised all 54 initial combinations. Checked the 20 available hours, 12 initially protected hours, every intermediate selection and review gate, all four capacity feedback bands, and the accepted, renegotiated, and declined groups. Forty initial boards fit within 20 hours. Twenty-two fit after the unexpected event with their original choices intact. |
| Unexpected responsibility and revision | All 54 combinations retained their four choices and gained exactly three protected hours at Stage 2. The before-and-after comparison matched independently calculated totals. A separate run revised earlier selections, reduced and withdrew commitments, checked the communication and agreement guidance, reopened the final board, and verified that the initial comparison values persisted. Overcommitted boards could proceed to completion. |
| Navigation and reset | The local directory opened Lab 4. Review, Continue, final review, revision, completion, and Finish led to their intended views. Finish displayed the Canvas return instruction. Restart cancellation preserved the board. Restart confirmation, Play Again, and reload cleared prior choices. |
| Layout and accessibility | Completed playthroughs at 320, 390, 768, and 1,280 CSS px in Chrome 158. Checked for horizontal overflow and clipping and measured visible buttons and radio labels at 44 × 44 CSS px or larger. Reviewed rendered desktop and mobile screens. A complete keyboard run used Tab, arrows, Enter, and Space. Verified focus styling, heading focus, How to Play dialog Escape and focus return, reduced-motion emulation, and polite announcements. Checked heading order, unique IDs, ARIA references, radio group names, and comparison table semantics. Sampled text contrast ranged from 4.77:1 to 11.31:1. The focus ring on the selected radio surface measured 5.54:1, and the radio label border on white measured 4.15:1. The 320 px run included emulated touch taps. |
| Standalone, iframe, and privacy | Verified local file startup, HTTP at a project subpath, and end-to-end play in a cross-origin iframe using `sandbox="allow-scripts"`. Finish kept the parent page in place. The monitored standalone runs issued only GET requests for the local directory, pages, and assets, with no failed requests or JavaScript errors. Verified empty cookies, local storage, session storage, IndexedDB, and Cache Storage. Choices lived in page memory. |
| Existing labs | SHA-256 verification matched all 15 files in Modules 1–3 and `shared-assets/` against the extracted workspace baseline saved before browser verification. Representative Chrome runs reached Finish from the directory for all three labs. Lab 1 covered evidence, both reconstructions, and the alternate account. Lab 2 covered reactions, the pause, assessment, message assembly, and transfer. Lab 3 covered workspace inspection, two work sessions, comparison, and the toolkit. |

### Lab 4 verification limits

The browser checks used local Playwright and Chrome. The hash comparison used the local extracted files, without a remote Git or published-site comparison. The Lab 4 browser checks covered the listed behaviors and sampled accessibility criteria. Screen-reader speech, a full automated accessibility scan, physical touch hardware, Safari, Firefox, learner timing for the 3–5 minute estimate, and actual Canvas Student View remain unverified. The GitHub Pages URL is the expected destination after instructor approval and deployment.

## Practice Lab 03 · The Attention Budget

| Area | Method and result |
| --- | --- |
| Deterministic rules | Node traversed all 10,189 valid six-block sequences and compared the 2,955 unfinished decision prefixes and resulting events with an independent model. Checks covered initialization, action availability, 10-minute costs, starting-energy thresholds, progress caps, recovery, message handling, both notification windows, the switching rule, combined reductions, and history data. No unfinished state had fewer than three available actions. |
| Balance | 125 sequences completed the draft and addressed the important message. Of those, 61 prepared the environment, 64 did not, and 112 included a purposeful break. These categories can overlap. Eleven completed both responsibilities after starting with messages and two did so after starting with browsing. A focus-only strategy reached eight units by block 5 with no energy and the message still pending. Six blocks of browsing or of repeated messages yielded no draft progress. The approved resource values were used as supplied. |
| Browser gameplay | Local Chromium-based Edge runs covered all four stages, out-of-order and initially concealed workspace reveals, all five actions, repeat messages, notifications, resource feedback, and timeline updates. The repeated session started at the original conditions. The comparison matched the engine’s actual results and the original timeline persisted through an optional third session. The third session included a pending draft and message and could still advance. |
| Transfer and completion | Placed multiple cards in one area, moved a card to another area, removed it, checked placement-dependent feedback, and revised and reviewed a retained plan. Verified the review gate, completion, the return-to-Canvas instruction, restart cancellation, and reset controls. |
| Responsive layout | End-to-end runs at 320, 390, 768, and 1,280 CSS px. Measured visible controls and checked the welcome view, survey, dashboard, comparison, and toolkit for horizontal overflow, clipping, and 44 × 44 CSS px target size. Reviewed rendered welcome, dashboard, comparison, and toolkit views. |
| Accessibility | Completed a 390 px run using native keyboard events. Verified the focus ring on tabbed controls, heading focus after stage changes, reopening of the review workflow, return of focus after removing a placed strategy, dialog Escape and focus return, reduced-motion emulation, and polite resource updates. Automated DOM checks covered heading order, unique IDs, ARIA references, and readable names and values for progress indicators. Sampled text contrast ratios ranged from 4.77:1 to 12.52:1, and sampled component and focus contrast ratios ranged from 3.79:1 to 6.13:1. A full 320 px run used emulated touch input. |
| Static hosting and privacy | Verified the root directory link, direct file access, a local HTTP server, and end-to-end play in a sandboxed iframe with `allow-scripts`. Finishing stayed in the same frame and displayed the return instruction. Browser runs observed no JavaScript errors, broken lab assets, third-party page requests, cookies, local or session storage entries, or IndexedDB databases. |
| Lab 1 and Lab 2 regressions | All 11 files in `module-1/`, `module-2/`, and `shared-assets/` matched their pre-change SHA-256 hashes in the extracted workspace. Local Chromium completed one representative path for each lab. Lab 1 covered evidence, both reconstructions, the alternate account, and the debrief. Lab 2 covered reaction reveals, an initial response, assessment, message assembly, a second pathway and comparison, transfer, and completion. |

### Representative viable strategies for instructor review

The following sequences are examples for verification. The student-facing lab does not display them.

| Block sequence | Draft and message | Remaining energy | Interruptions / switches |
| --- | --- | ---: | --- |
| Prepare, Focus, Break, Focus, Focus, Messages | 8 of 8 and addressed | 1 | 0 / 0 |
| Focus, Focus, Focus, Messages, Break, Focus | 8 of 8 and addressed | 1 | 1 / 0 |
| Focus, Focus, Focus, Focus, Focus, Messages | 8 of 8 and addressed | 0 | 2 / 0 |
| Browse, Messages, Focus, Break, Focus, Focus | 8 of 8 and addressed | 1 | 0 / 1 |

To reproduce the path counts after changing the rules, run this JavaScript in Node from the lab directory. The full verification also compared each transition with independent expectations and checked history, resource bounds, and disabled actions.

```js
const lab = require('./module-3/game.js');
const counts = { valid: 0, bothResponsibilities: 0 };
function visit(session) {
  if (session.block === lab.rules.blocks) {
    counts.valid++;
    if (session.work === lab.rules.requiredWork && session.addressed) counts.bothResponsibilities++;
    return;
  }
  for (const action of lab.available(session)) visit(lab.takeAction(session, action));
}
visit(lab.start());
console.log(counts);
```

### Lab 3 instructor acceptance checks

1. Time representative learner runs and verify the 5–7 minute estimate and 10-minute design target. Include learners who choose different strategies or finish a session with unfinished responsibilities.
2. Try the lab with a physical phone and a screen reader such as NVDA or VoiceOver. Check how it reads action consequences, simulated resources, comparison row and column headers, and strategy placement. Confirm the full experience in Firefox and Safari if those browsers are in use.
3. After instructor approval and deployment, verify the hosted URL and the Canvas embed in the actual course using Student View. Check the direct link, iframe sizing, scrolling, keyboard focus, and finish instruction. Check the Canvas mobile app if students will use it.

Local browser automation and visual inspection covered the conditions listed above. Assistive-technology speech, a full automated accessibility rules scan, physical touch hardware, non-Chromium browsers, learner timing, deployment, and institutional Canvas behavior were outside the verified scope. A page reload clears the in-memory session and transfer plan.

## Practice Lab 02 · The Moment Between

| Area | Method and result |
| --- | --- |
| Branch and consequence rules | Automated checks exercised all 539 valid message combinations across three initial decisions and eight assessment states. They verified component availability, the reply’s treatment of the revision scope, descriptive conditions, and feedback for prior tension, repair, and overlooked requirements. |
| Browser gameplay | Chromium runs covered all four stages, reaction cards opened out of order, the untimed pause, and proceeding without assessment. Representative outcomes included setting priorities while still frustrated, repairing the first interaction while making an unsupported assumption and commitment, and sending blame with deferred action. Visually reviewed the example outcomes. |
| Recovery and comparison | Browser checks verified that Try a Different Message preserved the assessment, rewinding cleared dependent choices, completed attempts remained available for side-by-side comparison, and Restart removed the history. Restart cancellation preserved the current run. |
| Transfer and completion | Rules checks exercised all 325 nonempty ordered subsets of the five actions. Browser checks added, removed, and moved actions in both directions, reviewed a revised sequence, and reached completion with a single action. Play Again reset the run and Finish displayed the return-to-Canvas instruction. |
| Responsive layout | Completed browser runs at 320, 390, 768, and 1,280 CSS px. Automated checks found no horizontal overflow or clipping of measured controls. Visible buttons, fragment cards, and expandable summaries met the 44 × 44 CSS px target. Visually reviewed the desktop and mobile welcome, desktop message builder, and mobile assessment and outcome views. |
| Accessibility | Completed Lab 2 using Tab, arrow keys, Enter, and Space. Verified stage-heading focus, visible focus indicators, Escape and focus return in How to Play, polite assessment announcements, and reduced-motion emulation. Automated DOM checks verified heading order, unique IDs, and referenced ARIA IDs on the exercised screens. Selected contrast pairs met their applicable thresholds, including 4.77:1 for white on Steel Blue, 6.13:1 for condition labels, and 5.54:1 for the focus outline against a selected fragment. Emulated touchscreen taps opened the lab and a reaction card. |
| Static hosting and data | The directory and lab worked under a local HTTP project subpath, and Lab 2 started from a local file. A 390 px cross-origin iframe with `sandbox="allow-scripts"` supported a complete playthrough and kept the host page open after Finish. Browser monitoring found no console errors, failed assets, external application requests, transmission of choices, cookies, web storage, IndexedDB databases, or Cache Storage entries. |

### Module 1 regression during Lab 2 development

Verified that all Module 1 source files and shared assets retained their original SHA-256 hashes. A fresh Chromium run followed the directory link, opened all evidence, completed both pattern reconstructions after trying a rejected placement on each, tried an unchanged comparison choice before replacing the trigger, used a hint in Alex’s case, and passed through the debrief, Finish and Play Again.

### Verification limits

Checks used local Chromium, automated rules and browser interactions, and visual inspection of rendered screens. Screen-reader speech, a full automated accessibility scan, physical touch devices, Safari, Firefox, and the institutional Canvas environment still need verification. Local iframe testing covers the browser behavior of the simulation. Canvas can apply its own embed rules. The 5–7 minute estimate and 10-minute target still need learner timing. A fresh page load starts a fresh session.

### Lab 2 instructor acceptance checks

1. Play the three initial decisions. Review whether the later replies feel plausible, the distinction between emotions and actions is clear, and students can recover from a reactive message.
2. Compare two different completed attempts. Check that the comparison shows the practical effects of assumptions, access to information, and next steps. In the transfer challenge, try the same actions in a different order and review the feedback.
3. Ask representative students to complete a first attempt. Check the 5–7 minute estimate and the 10-minute target, especially if students explore multiple attempts.
4. Complete a run with a physical phone and with NVDA or VoiceOver. Listen for reaction and assessment reveals, draft updates, sequence changes, and stage transitions.
5. After instructor approval and deployment, verify the HTTPS standalone URL and the saved Canvas embed in Student View on desktop and mobile. Check scrolling, keyboard entry and exit, direct-link fallback, and the return instruction. Confirm the activity is ungraded and requires no submission.

## Practice Lab 01 · The Pattern Detective

### Tests performed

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

### Instructor acceptance checks

1. Preview the lab alongside the Module 1 overview and confirm the name, instructional language, and debrief align with the course.
2. Ask representative students to complete a first attempt. Check that most finish in 5–7 minutes and that the activity fits the 10-minute target. Observe whether the reduced guidance in Alex's case supports independent reasoning.
3. Run the full activity using keyboard only, a physical phone, and a screen reader such as NVDA or VoiceOver. Check announcements for evidence reveals, incorrect placements, hints, correct placements, and stage changes. Check that dialog focus is contained and returns to its opener.
4. After instructor approval and publication, test the hosted URL and the saved Canvas page in Student View. Check the iframe title, scrolling, device layout, in-frame keyboard focus, the direct link, and the final return instruction. Try Canvas' mobile app if students will use it.
5. Confirm the Canvas placement remains ungraded and requires no submission. Keep the direct link available when offering the embedded view.
