# ManagingYourself
Managing Yourself Before Leading Others: Interactive game-based learning experiences

## LEAD 3030 Practice Labs

The Practice Labs are short browser-based learning activities for *Managing Yourself Before Leading Others*. Students investigate scenarios, test ideas, and reflect on how to apply what they learned. The activities are ungraded and require no submission, account, or gradebook integration.

### Available labs

**Module 1 · The Pattern Detective** — Recognizing Patterns, Habits, and Triggers. Open [the directory](./index.html) or [the game](./module-1/index.html). Estimated playing time is 5–7 minutes.

**Module 2 · The Moment Between** — Managing Your Reactions: Emotions, Stress, and Self-Regulation. Play as Avery during a last-minute project change. Decide what to do with an initial draft, assess the situation, construct a response, and compare how different decisions affect the conversation. A second scenario gives students a chance to apply what they practiced. Estimated playing time is 5–7 minutes. [Open Practice Lab 02](./module-2/index.html).

**Module 3 · The Attention Budget** — Managing Attention: Focus, Distraction, and Mental Energy. Balance an important draft and a communication responsibility across six simulated work blocks. Compare strategies under the same starting conditions, then build a plan for a challenging reading. The activity complements the Attention Audit. Estimated playing time is 5–7 minutes. [Open Practice Lab 03](./module-3/index.html).

**Module 4 · The Commitment Challenge** — Managing Commitments: Priorities, Limits, and Saying Yes or No. Build a commitment board, then adjust it when an unexpected group project responsibility arrives. Estimated playing time is 3–5 minutes. [Open Practice Lab 04](./module-4/index.html).

**Module 5 · The Reliability Challenge** — Following Through: Accountability, Reliability, and Execution. Sequence an execution plan for a team presentation, then respond when a setback puts the deadline at risk. Estimated playing time is 3–5 minutes. [Open Practice Lab 05](./module-5/index.html).

**Module 6 · The Pressure Test** — Managing Yourself Under Pressure: Judgment and Intentional Response. Make three decisions as an assignment deadline, a professor's concern, and a request to arrive early for work converge. Estimated playing time is 3–5 minutes. [Open Practice Lab 06](./module-6/index.html).

### Preview locally

Open `index.html` in a browser and select a lab, or open its `module-N/index.html` directly. Keep the directory structure intact. No installation or build is required.

To test over HTTP, open a terminal in the `leadership-practice-labs` folder and run this command with Python 3:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open the local directory or a lab directly. Stop the server with Ctrl+C when finished. [Directory](http://127.0.0.1:8000/) · [Lab 1](http://127.0.0.1:8000/module-1/) · [Lab 2](http://127.0.0.1:8000/module-2/) · [Lab 3](http://127.0.0.1:8000/module-3/)

For Lab 4 in this checkout, start the HTTP server at the repository root, then open [Lab 4](http://127.0.0.1:8000/module-4/).

For Lab 5 in this checkout, open [Lab 5](http://127.0.0.1:8000/module-5/) after starting the local server.

For Lab 6 in this checkout, open [Lab 6](http://127.0.0.1:8000/module-6/) after starting the local server.

### File map

| Path | Purpose |
| --- | --- |
| `index.html` | Directory of available labs |
| `shared-assets/css/practice-lab.css` | Shared design tokens, layouts, controls, and accessibility styles |
| `shared-assets/js/practice-lab.js` | Shared shell, dialogs, progress, feedback, hints, navigation, cards, and select-and-place input |
| `shared-assets/icons/investigate.svg` | Local site icon |
| `module-1/index.html` | Standalone game entry point |
| `module-1/game.css` | Evidence timeline, placement board, comparison, and illustration styles |
| `module-1/game.js` | Stage rules, state, and keyboard focus |
| `module-1/content.js` | Scenarios, evidence, classifications, feedback, and debrief |
| `module-2/index.html` | Standalone game entry point and inline reaction–pause–response illustration |
| `module-2/content.js` | Scenarios, available actions, draft fragments, reply text, feedback, and debrief |
| `module-2/game.js` | Branching rules, message assembly and consequences, session history, and transfer sequence |
| `module-2/game.css` | Reaction map, assessment board, message builder, comparison, and sequence layouts |
| `module-3/index.html` | Standalone entry point and inline dashboard illustration |
| `module-3/content.js` | Scenarios, action descriptions, notification messages, toolkit, and debrief |
| `module-3/game.js` | Deterministic simulation, dashboard, comparison, toolkit feedback, and in-memory session state |
| `module-3/game.css` | Resource indicators, action cards, timeline, comparison, and toolkit layouts |
| `module-4/index.html` | Standalone entry point and inline planner illustration |
| `module-4/content.js` | Protected commitments, requests, option hours, feedback, and debrief |
| `module-4/game.js` | Commitment board, capacity calculations, initial and final reviews, and in-memory state |
| `module-4/game.css` | Capacity dashboard, commitment cards, and responsive comparison |
| `module-5/index.html` | Standalone entry point and inline commitment tracker illustration |
| `module-5/content.js` | Scenarios, action cards, observation copy, and debrief |
| `module-5/game.js` | Shared sequencing board for both stages, feedback rules, and in-memory state |
| `module-5/game.css` | Responsive sequencing board, action controls, and review layout |
| `module-6/index.html` | Standalone entry point and inline pressure, pause, and reply illustration |
| `module-6/content.js` | Scenario, response options, feedback, reminders, review observations, and completion copy |
| `module-6/game.js` | Shared decision renderer, deterministic review, navigation, and in-memory state |
| `module-6/game.css` | Responsive situation summary, radio cards, and decision review |
| [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) | Visual and interaction standards |
| [GAME-DESIGN-STANDARDS.md](./GAME-DESIGN-STANDARDS.md) | Instructional design standards |
| [TESTING.md](./TESTING.md) | Verification results and acceptance checks |

### Maintain or add a lab

1. Revise Module 1 case copy and feedback in `module-1/content.js`. Keep evidence IDs unique and stable. Make each `slot` match an ID in `elements`, with one card per slot in each reconstruction. Update the scenario, evidence, and explanations together when changing a case.
2. For an approved future lab, add a `module-N/` folder with an HTML entry point and its own content, game rules, and styles as needed. Load the shared stylesheet and the deferred shared script before the lab scripts, with paths relative to the entry page.
3. Initialize `PracticeLab.createShell(root, options)` with the lab name, estimated duration, stage count, instructions callback, and restart callbacks. Use `shell.show({ node, heading }, stage)` for stage transitions and `shell.announce(message)` for contextual feedback. Keep state in memory and handle progression in the lab script.
4. Use the shared welcome, completion, navigation, feedback, hint, and card builders. For placement, supply selection and placement callbacks to `PracticeLab.selectAndPlace()`, then create sources and destinations by ID. Stage logic validates attempted moves and updates the board.
5. Test the new lab against [TESTING.md](./TESTING.md). Add an active directory link when the experience is ready for review.
6. For Module 2, edit scenario and instructional copy in `module-2/content.js`. Keep the option keys stable when changing wording. If an action, option, or condition changes, review its availability and consequence rules in `module-2/game.js`. Retest all valid combinations affected by the change. Rewinding resets the decisions and messages that depend on the initial action. Restart and Play Again also clear completed attempts.

### Lab 6 mechanics and maintenance

The Pressure Test uses one continuous situation with three decisions. Each response gives immediate feedback and a potential consequence. The second and third decisions recall the preceding choice, and the professor clarifies the required revision at the third decision in every run. The final review lists all three selections and provides two observations that connect the last decision to the earlier ones. Every sequence can reach completion. The times are scenario details. Learners can take as much time as needed.

Edit the wording in `module-6/content.js`. Keep action IDs stable and preserve the approved option order. The two review tables use earlier action IDs as rows and final action IDs as columns. Update the corresponding reminders and review copy when revising an option, then recheck all 27 combinations. Choices live in the current page and clear on Restart, Play Again, or reload. The completion prompts are for private reflection. The lab has no submission, grading, or activity tracking. See [Lab 6 verification](./TESTING.md#practice-lab-06--the-pressure-test) for the conditions tested.

### Lab 6 repository and Canvas setup

Review Lab 6 on the `lead-3030-pressure-test` branch. Deploy after final instructor approval using the existing GitHub Pages configuration.

After instructor approval and deployment, verify the expected standalone address and paste this embed in the Canvas Rich Content Editor's HTML view. Keep the direct link available as a fallback. In Student View, check the saved iframe's scrolling, keyboard access, and return instruction. Adjust the height as needed. [Expected Lab 6 GitHub Pages address](https://ddearden.github.io/ManagingYourself/module-6/index.html)

```html
<iframe
  src="https://ddearden.github.io/ManagingYourself/module-6/index.html"
  title="The Pressure Test — LEAD 3030 Practice Lab 06"
  width="100%"
  height="860"
  style="border:0;">
</iframe>
<p><a href="https://ddearden.github.io/ManagingYourself/module-6/index.html">Open The Pressure Test in your browser</a></p>
```

### Lab 5 mechanics and maintenance

The Reliability Challenge uses one team presentation scenario and a standardized Wednesday setback. Students order five of eight actions for their execution plan, then three of six actions for their response. Each review explains how the selected actions and their order affect the team. Students can revise either sequence before advancing. The second stage begins with an empty sequence for every student. The completion screen includes private reflection prompts and a return-to-Canvas instruction.

Edit scenarios, action labels and descriptions, and feedback copy in `module-5/content.js`. Keep action IDs stable and unique within each stage. If an action or its meaning changes, update the relevant observation rules in `module-5/game.js` and rerun the ordered-selection checks in [TESTING.md](./TESTING.md#practice-lab-05--the-reliability-challenge). Both stages use the same sequencing board. Decisions live in the current page and clear on Restart, Play Again, or a reload.

### Lab 5 repository and Canvas setup

Review Lab 5 on the `lead-3030-reliability-challenge` branch. Deploy after instructor approval using the existing GitHub Pages configuration.

After instructor approval and deployment, verify the expected standalone URL and paste the following HTML into the Canvas Rich Content Editor. Keep the direct link available for students whose course viewer blocks the iframe. In Canvas Student View, check that scripts run, keyboard focus can enter and leave the frame, and the return instruction is visible. Adjust the iframe height as needed. The activity requires no Canvas submission or gradebook setup. [Expected Lab 5 GitHub Pages address](https://ddearden.github.io/ManagingYourself/module-5/index.html)

```html
<iframe
  src="https://ddearden.github.io/ManagingYourself/module-5/index.html"
  title="The Reliability Challenge — LEAD 3030 Practice Lab 05"
  width="100%"
  height="860"
  style="border:0;">
</iframe>
<p><a href="https://ddearden.github.io/ManagingYourself/module-5/index.html">Open The Reliability Challenge in your browser</a></p>
```

### Lab 4 mechanics and maintenance

The board starts with 20 available hours and 12 hours of protected commitments. Students decide how to respond to four requests. The initial review saves their choices and totals for comparison. The group project adds three protected hours for the final board. Students can keep or revise any of their four choices. Reducing or withdrawing a prior commitment prompts timely communication. Both boards can exceed capacity, and students can complete the activity in that state.

Edit the scenario, protected commitments, option hours, and instructional copy in `module-4/content.js`. Keep request IDs unique and retain one option per action type in each request. If hours change, check the scenario wording and available-hours value in `module-4/game.js`, then rerun capacity and comparison checks. Changes to the final board leave the initial snapshot intact. Restart, Play Again, and a page reload clear the in-memory session. The lab assumes reasonable renegotiation requests are accepted so students can focus on capacity and follow-through. Verification limits are recorded in [TESTING.md](./TESTING.md#practice-lab-04--the-commitment-challenge).

### Lab 4 repository and Canvas setup

Review Lab 4 on the `lead-3030-commitment-challenge` branch. Keep deployment subject to instructor approval and use the existing GitHub Pages configuration.

After approval and deployment, verify the expected standalone URL and use the following embed in the Canvas Rich Content Editor’s HTML view. Retain the direct link for students using a viewer that blocks the iframe. Adjust iframe height after checking scrolling, keyboard access, and the return instruction in Student View. The activity requires no submission or gradebook setup. [Expected Lab 4 GitHub Pages address](https://ddearden.github.io/ManagingYourself/module-4/index.html)

```html
<iframe
  src="https://ddearden.github.io/ManagingYourself/module-4/index.html"
  title="The Commitment Challenge — LEAD 3030 Practice Lab 04"
  width="100%"
  height="860"
  style="border:0;">
</iframe>
<p><a href="https://ddearden.github.io/ManagingYourself/module-4/index.html">Open The Commitment Challenge in your browser</a></p>
```

### Lab 3 mechanics and maintenance

Each session starts with 60 simulated minutes, 5 of 6 energy units, and 8 work units remaining on the draft. Five actions each use one 10-minute block. Focused work yields up to 3, 2, or 1 unit depending on starting energy, then costs 2 energy. A focus block immediately after messages or browsing loses 1 unit of potential progress. Nonessential notifications before blocks 2 and 4 can each reduce focused progress by another unit. Preparing the environment silences those alerts. Purposeful breaks restore up to 3 energy, message checking costs 1 energy and addresses the pending message, and browsing leaves work and energy unchanged. The values illustrate trade-offs. They do not measure real-world attention or productivity.

Edit the `rules` object at the top of `module-3/game.js` to adjust block count or length, starting and maximum energy, required work, action effects, or the notification schedule. Keep `workByEnergy` ordered by descending energy threshold with a zero-energy entry. Match any revised notification block numbers to the messages in `module-3/content.js`. Update the scenario, action explanations, instructions, and test expectations when mechanics or session length change. Rerun the sequence and browser checks described in [TESTING.md](./TESTING.md#practice-lab-03--the-attention-budget) to check the balance and confirm that multiple approaches remain viable.

Revise the reading scenario, toolkit cards, and placement-specific guidance in `content.js`. Each card has a stable key, a label, and one explanation for each of the three areas in their displayed order. Check the relevant plan observations in `transferReview` if you add a card or change a key. The browser keeps the original and subsequent simulations in memory until Play Again, Restart, or page reload.

### Review and merge Lab 3

The deliverable lives in the extracted `leadership-practice-labs` folder. In a checkout of `ddearden/ManagingYourself`, update your local `main` to the current upstream revision, then create the development branch. Copy the four `module-3/` files into the repository root’s corresponding folder. Apply the Lab 3 additions to the existing root `index.html`, `README.md`, and `TESTING.md` while retaining newer upstream edits. The existing modules and shared assets need no transfer.

```sh
git switch -c lead-3030-attention-budget main
# Transfer the four Module 3 files and apply the three root-file updates.
git add module-3/ index.html README.md TESTING.md
git diff --cached --check
git diff --cached
git commit -m "Add LEAD 3030 Practice Lab 03: The Attention Budget"
```

Preview the branch locally, run the [instructor acceptance checks](./TESTING.md#lab-3-instructor-acceptance-checks), then open a pull request through the repository’s normal review process. Keep the changes off the Pages publishing branch until the instructor approves publication. After approval, merge through the reviewed pull request using the existing Pages configuration.

### Lab 3 GitHub Pages and Canvas setup after approval

Verify that the approved deployment serves the standalone page at the expected URL. Keep the direct link available to students alongside the iframe in the Canvas Rich Content Editor’s HTML view. Adjust the frame height after checking scrolling and keyboard access in Student View. The activity requires no Canvas submission or gradebook setup. [Expected Lab 3 GitHub Pages address](https://ddearden.github.io/ManagingYourself/module-3/index.html)

```html
<iframe
  src="https://ddearden.github.io/ManagingYourself/module-3/index.html"
  title="The Attention Budget — LEAD 3030 Practice Lab 03"
  width="100%"
  height="860"
  style="border:0;">
</iframe>
<p><a href="https://ddearden.github.io/ManagingYourself/module-3/index.html">Open The Attention Budget in your browser</a></p>
```

### Review and merge Lab 2

This workspace is an extracted local copy. In the existing `ManagingYourself` Git checkout, start from the current main branch and create the development branch below. Copy the four files in `module-2/` into a matching folder at the checkout root. Apply the Lab 2 additions to the checkout’s root `index.html`, `README.md`, and `TESTING.md`. If the checkout has newer edits in those three files, retain them while applying the additions.

```sh
git switch -c lead-3030-moment-between main
# Transfer the Lab 2 files and root-file changes before staging.
git add module-2/ index.html README.md TESTING.md
git diff --cached --check
git diff --cached
git commit -m "Add LEAD 3030 Practice Lab 02: The Moment Between"
```

Preview the branch locally and run the [Lab 2 acceptance checks](./TESTING.md#lab-2-instructor-acceptance-checks). Open a pull request through the repository’s normal review process. Keep the changes off the Pages publishing branch until the instructor approves publication. After approval, merge through the reviewed pull request using the existing GitHub Pages configuration.

### Lab 2 GitHub Pages and Canvas setup after approval

The expected published address is [The Moment Between on GitHub Pages](https://ddearden.github.io/ManagingYourself/module-2/index.html). Verify the hosted standalone page after the approved deployment. Use the existing course navigation and the following embed in the Canvas Rich Content Editor’s HTML view.

```html
<iframe
  src="https://ddearden.github.io/ManagingYourself/module-2/index.html"
  title="The Moment Between — LEAD 3030 Practice Lab 02"
  width="100%"
  height="860"
  style="border:0;">
</iframe>
<p><a href="https://ddearden.github.io/ManagingYourself/module-2/index.html">Open The Moment Between in your browser</a></p>
```

Adjust the frame height after testing in Canvas Student View. Keep the direct link available for students who use a viewer that blocks the iframe. The activity requires no Canvas submission or gradebook configuration.

### Module 1 repository handoff

The delivered folder can be reviewed independently of the Canvas course assets. In the intended Git checkout, create a feature branch, add this folder, run the acceptance checks, and inspect the staged diff before opening a pull request.

```sh
git switch -c lead-3030-pattern-detective
git add leadership-practice-labs/
git diff --cached --stat
git diff --cached --check
git diff --cached
git commit -m "Add LEAD 3030 Practice Lab foundation and Pattern Detective"
```

Use the repository’s normal pull request review and merge process. If the destination is a dedicated site repository with the lab directory contents at its root, stage those files at the root instead. The supplied workspace is an extracted directory without Git metadata, so the handoff consists of local files. Check the destination repository’s deployment settings before merging into any Pages publishing branch.

### Module 1 GitHub Pages setup after instructor approval

1. Use a dedicated Pages repository for the lab source, or use an approved Pages workflow that uploads only `leadership-practice-labs/` from the larger repository. For a dedicated repository, place the contents of this folder at the repository root. The site has no build step.
2. For a dedicated repository, open **Settings → Pages**, select **Deploy from a branch**, and choose the approved branch and **/(root)**. For a larger repository, use the GitHub Actions publishing source with the folder as the static artifact. Review the publishing scope before enabling Pages. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. Verify the published directory and the `module-1/` page over HTTPS. Use the specific Module 1 HTTPS URL in Canvas.

### Module 1 Canvas setup after instructor approval

On the Module 1 Practice Lab page, retain the approved Canvas navigation and use the hosted game URL in the Rich Content Editor’s HTML view. Replace both instances of `REPLACE_WITH_APPROVED_HTTPS_LAB_URL` before saving.

```html
<iframe
  src="REPLACE_WITH_APPROVED_HTTPS_LAB_URL"
  title="The Pattern Detective — LEAD 3030 Practice Lab 01"
  width="100%"
  height="860"
  style="border:0;">
</iframe>
<p><a href="REPLACE_WITH_APPROVED_HTTPS_LAB_URL">Open The Pattern Detective in your browser</a></p>
```

The frame height is a starting point. Check the saved page in Canvas Student View on desktop and mobile, including keyboard navigation and scrolling inside the frame. If the editor strips the frame or the course viewer blocks it, use the standalone link or a Canvas **External URL** module item with **Load in a new tab**. [Canvas HTML view guide](https://community.instructure.com/en/instructure/kb/articles/662912-how-do-i-use-the-html-view-in-the-rich-content-editor) · [Canvas External URL guide](https://community.instructure.com/zh/instructure/kb/articles/660907-how-do-i-add-an-external-url-as-a-module-item)

The existing Module 1 overview calls the activity **Mapping a Pattern**. Confirm the Canvas-facing title with the instructor before adding the game so the overview, Practice Lab page, and module item use consistent language.
