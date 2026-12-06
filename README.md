# ManagingYourself
Managing Yourself Before Leading Others: Interactive game-based learning experiences

## LEAD 3030 Practice Labs

The Practice Labs are short browser-based learning activities for *Managing Yourself Before Leading Others*. Students investigate scenarios, test ideas, and reflect on how to apply what they learned. The activities are ungraded and require no submission, account, or gradebook integration.

### Available labs

**Module 1 · The Pattern Detective** — Recognizing Patterns, Habits, and Triggers. Open [the directory](./index.html) or [the game](./module-1/index.html). Estimated playing time is 5–7 minutes.

**Module 2 · The Moment Between** — Managing Your Reactions: Emotions, Stress, and Self-Regulation. Play as Avery during a last-minute project change. Decide what to do with an initial draft, assess the situation, construct a response, and compare how different decisions affect the conversation. A second scenario gives students a chance to apply what they practiced. Estimated playing time is 5–7 minutes. [Open Practice Lab 02](./module-2/index.html).

### Preview locally

Open `index.html` in a browser and select a lab. You can also open `module-2/index.html` or `module-1/index.html` directly. Keep the directory structure intact. No installation or build is required.

To test over HTTP, open a terminal in the `leadership-practice-labs` folder and run this command with Python 3:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local directory](http://127.0.0.1:8000/), [Lab 1](http://127.0.0.1:8000/module-1/), or [Lab 2](http://127.0.0.1:8000/module-2/). Stop the server with Ctrl+C when finished.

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
