# HLP (Updated): Installed GitHub Apps Confirmation Frames + Eligibility & Constraint Refutations

## Part A — Installed GitHub Apps Confirmation Frames & Rebuilt Quickstart GIFs

1. **Browser & auth handling:**
   - Reuse the user-launched foreground Chrome session (`--user-data-dir=C:\Users\Sergey\.gemini\antigravity-acp\brain\8e3ca953-f1ad-41ef-bff9-95515f37d5dd\scratch\browser-profile-spare`) once logged in / sudo-confirmed (`@ai-assistant-grand`), without asking the user to manually do post-login steps unless GitHub requires interactive password confirmation (`Confirm access`).
2. **Capture sequence (`1280×764` Chrome-framed PNGs):**
   - **DW Reviewer (`Quickstart-Reviewer-Comment-To-Review`, 7 steps):**
     - Install `digitalworker-reviewer` on `ai-assistant-grand/demo-repo`.
     - Capture `https://github.com/ai-assistant-grand/demo-repo/settings/installations` showing `digitalworker-reviewer` (`Developed by grandua` · `Configure`) as **`03-repo-installed-apps-confirmation.png`** (shifting existing steps `03..06` -> `04..07`).
   - **DW Agent (`Quickstart-Agent-Issue-To-PR`, 8 steps):**
     - Install `digitalworker-agent` on `ai-assistant-grand/demo-repo`.
     - Capture `https://github.com/ai-assistant-grand/demo-repo/settings/installations` showing **both `digitalworker-agent` and `digitalworker-reviewer`** under **Installed GitHub Apps** as **`03-repo-installed-apps-confirmation.png`** (shifting existing steps `03..07` -> `04..08`).
3. **Rebuild & embed updates:**
   - Rebuild both `1280×800` GIFs (`dw-reviewer-quickstart.gif`, `dw-agent-quickstart.gif`, `< 800 KB` each) and visually inspect every new frame + rebuilt GIF via `view_file`.
   - Update step counts (`7-step` / `8-step`) and `<sub>` step summaries in `DigitalWorker/Docs/Sales/Sell-Sheet.md` and `DigitalWorker/Docs/Sales/Sell-Sheet-L1.md`.

## Part B — Eligibility & Constraint-Refutation Doc Updates (`Sell-Sheet-L1.md` & `Sell-Sheet.md`)

1. **Overall eligibility framing inside `## Self-filter: Do NOT use DigitalWorker If` (`Sell-Sheet-L1.md`):**
   - Explain clearly that **DigitalWorker can be used by anyone who needs high-quality software fast and cheap** — regardless of whether they have a GitHub account, a GitHub repo, repo admin rights, software developers working for them, or any knowledge of how to develop software — and that **for repositories requiring Zero Data Retention (ZDR), contact us to get a ZDR agreement with us** (1-click email link).
2. **Constraint refutations (exact approved positions):**
   - **No GitHub account and no GitHub repo?** *(Keep existing turnkey setup bullet)* We create a ready-to-use GitHub account with both DW Agent and DW Reviewer installed and transfer full ownership to you (1-click email).
   - **Not an admin of a public GitHub repo you work on?** You can still use **DigitalWorker Reviewer** on any public repo by creating a GitHub Issue with a link to your PR (`grandua/dw-public-reviews`, zero admin rights or install needed). Also highlight *"Not a repo admin?"* at `Get DigitalWorker Reviewer` (`Sell-Sheet-L1.md`) and in L0 (`Sell-Sheet.md`).
   - **No developers working for you?** **DigitalWorker Agent** is the most practical dev to start working with *(it plans before coding, writes tests first, and creates pull requests with clean maintainable code and architecture)*, and you can always ask for help from our developers.
   - **No knowledge of how to develop software?** Working with us or with DigitalWorker directly is the fastest and most practical way to mitigate that issue and get the missing knowledge over a reasonable time span.
   - **Private-code security / CTO won't approve a new App yet?** Refute by asking them to **contact us to request a ZDR agreement** (1-click email; never claim DW Reviewer works on private repos).
   - **No budget / can't justify tool spend or credit card approval just to evaluate?** Both Apps and public-PR mirror reviews include a **free trial** with no credit card required (nothing auto-charged; no `$15` figure, never claim mirror reviews are "free" outside the free trial).
   - **Codebase is already messy / vibe-coded / legacy?** **DigitalWorker Agent** works incrementally on brownfield/AI-slop repos, ticket by ticket, no rewrite required. We can get you **200–500 lines of code modernized per day** if you hire us.
   - **Stack isn't C# / `.NET` (or custom company rules)?** DigitalWorker works across stacks, and its Instruction Engine can run your own custom Markdown rules/checklists also.
   - **Not sure whether DigitalWorker fits your setup or how to begin?** **1-click email to ask us or set up a meeting with us.**
3. **L0 (`Sell-Sheet.md`) alignment:**
   - Keep L0 concise: update `free, no card` to `free trial, no card` on the public-PR button subline and add a compact subline noting *"Not a public repo admin? Use the no-install PR review above. No GitHub account, devs, or coding background? See options & turnkey setup →"*.

---

Context: We have multiple screenshots of how both our DW GH Apps work in C:\Work\Projects\digitalworker-docs\Sells-Sheet-Images\, but you can make additional screenshots using Playwright CLI skill also if something is missing yet, and you can use our image redact skill to redact anything undesirable or sensitive from our screenshots. Are you able to "see" our existing iamges, given that you are Devin Local running on SWE-2.1 model?

Task: We need to create: 	-A simple gif how to install DW Agent, create an GH issue with DW label and how it results into a PR step-by-step. -A simple gif how to install DW Reviewer, create a comment on GH PR with "DW review" label and how a PR review with comments from DW Reviewer are created as a result. the purpose of both to make a prospect feel that they already know everything they need (the full start to finish flow) to start working with both DW Agent and DW Reviewer GH Apps if they decide so, and that all this is quick and simple and they can surely do it in 1-2 minutes. The purpose behind that purpose is to improve a conversion rate. -Let us start with a HLP what existing files you will use, which of those you will edit and why, what additional screenshots you will have to take and how you will navigate there in order take them (consider taking a screenshot after each navigation step also, as we need to visualize/explain the full flow in real life pictures).  Suggest where on L0 and L1 to put those new gifs. Do not replace any files - always create new ones. Organize file names and folder structure in an easy to understand by use-case fashion. Keep both gifs and original screenshots they were made from. 

---

# HLP: Quickstart Walkthrough GIFs for DW Reviewer & DW Agent

## 1. Execution & Blocker-Reporting Rules

- **Report blockers instead of working around them:** During HLP execution, if you hit any issue — such as lack of access/permissions that a real prospect would also face, a login/CAPTCHA wall, a missing button, a failed bot run, or any UI/product defect — **stop and report the issue with clear repro steps** (URL, account/login state, action taken, observed output vs. expected behavior) instead of inventing a workaround.
- **Headed Playwright CLI login with the user's spare GitHub account:** Do **not** create a new GitHub account. Instead, launch a separate persistent **headed** `playwright-cli` session (e.g., `playwright-cli -s=spare open --headed --profile=.browser-profile-spare https://github.com/login`, resized to `1280×800`) so the user can sign in once to their spare GitHub account (keeping `.browser-profile` for `grandua` separate and untouched).
- **Zero new GitHub Issues or PRs created:** Execution is strictly read/screenshot-only on GitHub — do **not** submit any new Issue, PR, or comment, and do **not** commit an install (capture `/issues/new`, PR comment box, and `/installations/new` *before* clicking Submit/Comment/Install).

---

## 2. Confirmed Decisions & Repository Source-of-Truth

- **Triggers to demonstrate:** **`@digitalworker`** in the GitHub Issue (DW Agent) and **`@digitalworker review`** in the PR comment (DW Reviewer).
- **Install screen capture:** Use a **logged-out** view (or the fresh spare GitHub account if the apps are not installed on it) for `/apps/<slug>` (`Install` button), and the **headed spare-account session** for `/installations/new` (`Only select repositories` -> `Install`), leaving active `grandua` installations untouched.
- **Single-thread continuity:** Each GIF stays on **one real GitHub Issue -> PR** (`grandua/Digital-Worker-Demo` **Issue #27 -> PR #29**) and **one real PR** (`grandua/dw-public-reviews` **PR #16**) start-to-finish.
- **Source-of-truth files (per `C:\Work\Projects\DigitalWorker\.github\workflows\sync-docs.yml`):**
  - **L0:** Edit **`C:\Work\Projects\DigitalWorker\Docs\Sales\Sell-Sheet.md`** (synced automatically by GitHub Actions into `digitalworker-docs/ReadMe.md` and `llms.txt`). Do **not** edit `digitalworker-docs/ReadMe.md` or `llms.txt` directly.
  - **L1:** Edit **`C:\Work\Projects\DigitalWorker\\Docs\\Sales\\Sell-Sheet-L1.md`** (synced automatically into `digitalworker-docs/Sell-Sheet-L1.md` and `llms.txt`). Do **not** edit `digitalworker-docs/Sell-Sheet-L1.md` directly.
  - **Images & GIFs:** Add new files directly under **`C:\Work\Projects\digitalworker-docs\Sells-Sheet-Images\GitHub-Apps\`** (`sync-docs.yml` only copies `domain-logic-complexity-chart.svg` and preserves all other assets in `Sells-Sheet-Images/`). Never overwrite existing files.

---

## 3. Visual Audit of Existing Assets & Demo Runs

### A. Visual Audit of `Sells-Sheet-Images/`
| Asset | What it actually shows | Decision |
|---|---|---|
| `DigitalWorker-Reviewer/GitHub-PR-Review/pr16-latest-review-score.png` | Clean PR #16 sequence: `@digitalWorker review` -> `"DigitalWorker is busy working"` -> completed `Score: C` summary & `Key risks` | **Reuse** (Reviewer Frames 4–5) |
| `DigitalWorker-Reviewer/GitHub-PR-Review/pr16-inline-critical-comment.png` | Clean inline `CRITICAL — design issue` comment on PR #16 (`TemplateInspectorController.cs`) | **Reuse** (Reviewer Frame 6) |
| `DigitalWorker-Agent/GitHub-Issues/issue-27-agent-conversation-top.png` | Issue #27 (`encapsulate`) opening spec with `@digitalWorker` mention & `dw-done` label | **Re-capture** in unified `1280×800` session |
| `DigitalWorker-Agent/GitHub-Issues/issue-27-checkpoint-plan.png` | `digitalworker-agent[bot]` upfront plan checkpoint on Issue #27 *(note: footer contains `Docs/_Current[****].md`)* | **Re-capture** scrolled above footer leak |
| `pr16-request-review-command.png` | Top shows a **`Provider stalled — no agent output for 10 minutes`** error banner | **Reject** (conversion killer) |
| `pr11-bottom-review-summary.png` | Different PR (#11) + `[****]` leak | **Reject** (`pr16-latest-review-score.png` is cleaner & matches PR #16) |
| `pr16-reviewer-summary-top.png`, `pr16-files-inline-comments.png` | Only PR header commits / diff with zero inline comments | **Reject** (misleading filenames) |
| `dw-agent-app-page.png`, `dw-reviewer-app-page.png` | Owner `Configure` + Marketplace admin link / cropped install button | **Reject** (re-capture clean `Install` view) |
| `dw-agent-installed-settings.png`, `dw-reviewer-installed-settings.png`, `demo-repo-integrations.png`, `public-reviews-repo-integrations.png` | Account/repo `Settings -> Installed GitHub Apps` pages (`"Installed 3 months ago"`), not install repo-picker | **Reject** (re-capture `/installations/new`) |
| `issue-27-agent-conversation-comments.png` | Shows `dw-blocked`, manual resume, and internal tokens (`WorkflowsMcp`, `/[] review`, `[****].md`) | **Reject** (scroll to clean bottom PR #29 link + PR #29 directly) |

### B. Audit of Real DW Agent GitHub Issue Runs Across `grandua` Repos
Checked all repositories under `grandua` (`Digital-Worker-Demo`, `dw-e2e-sandbox`, `DigitalWorker`, `digitalworker-docs`, `BankStatementProcessing`):
- Most `Digital-Worker-Demo` PRs (#1–#22) came from Trello cards; Issues #23–#26 were onboarding/Q&A checks without PRs; `dw-e2e-sandbox` #9–#11 were onboarding tests.
- **`grandua/Digital-Worker-Demo` Issue #27 -> PR #29 (`MERGED`, `127/127 tests green`)** is the complete end-to-end GH Issue -> PR run, so the Agent GIF follows **Issue #27 -> PR #29** start-to-finish (framing the clean opening issue, upfront plan checkpoint, bottom `dw-done` / PR #29 link, and merged PR #29 — never showing the `dw-blocked` middle comments).

---

## 4. Storyboards & Exact Navigation Plan (`1280×800`)

### Conversion Design Rules
- **6–7 frames per GIF (~13–15s loop):** Intermediate frames **1.8s–2.0s**, final payoff frame held **3.5s**.
- **Clean step strip in GIF only:** Overlay a subtle 36px top bar (`Step X of N · ...`) + soft highlight around the target button/comment in the assembled `.gif`, while keeping unannotated screenshots in `frames/`.

---

### Use Case A: DW Reviewer (`dw-reviewer-quickstart.gif`) — ~1 Min Setup, Read-Only
*All PR frames stay on **`grandua/dw-public-reviews` PR #16**.*

| Frame | Beat | Source | Exact Navigation & Capture |
|---|---|---|---|
| **01** | App page & **Install** | **New** | Open `https://github.com/apps/digitalworker-reviewer` in the **logged-out** view (or spare account if uninstalled) at `1280×800`. Capture showing the green **`Install`** button and read-only description. |
| **02** | Select repo & confirm | **New** | In the **headed spare-account session**, open `https://github.com/apps/digitalworker-reviewer/installations/new`. Select **`Only select repositories`**, pick a repo (spare account must own ≥1 repo to show the picker), capture with **`Install`** visible (do not click Install). |
| **03** | Comment `@digitalworker review` | **New** | Open `https://github.com/grandua/dw-public-reviews/pull/16` in the headed logged-in session, scroll to the bottom comment box, type **`@digitalworker review`**, and capture with **`Comment`** visible (do **not** submit). |
| **04** | Bot acknowledges | **Reuse / Crop** | Crop top portion of `pr16-latest-review-score.png` showing `@digitalWorker review` + `digitalworker-reviewer[bot]` `"DigitalWorker is busy working"`. |
| **05** | PR review summary & grade | **Reuse** | `DigitalWorker-Reviewer/GitHub-PR-Review/pr16-latest-review-score.png` normalized to `1280×800` (shows `@digitalWorker review` -> busy ack -> **`Score: C`** summary & **`Key risks`**). |
| **06** | Inline finding on diff | **Reuse** | `DigitalWorker-Reviewer/GitHub-PR-Review/pr16-inline-critical-comment.png` normalized to `1280×800` (shows **`CRITICAL — design issue`** inline on `TemplateInspectorController.cs`). *(Hold 3.5s.)* |

**New captures needed:** **3 screenshots** (Frames 01–03).

---

### Use Case B: DW Agent (`dw-agent-quickstart.gif`) — ~2 Min Setup, Issue to PR
*All Issue/PR frames stay on **`grandua/Digital-Worker-Demo` Issue #27 -> PR #29**.*

| Frame | Beat | Source | Exact Navigation & Capture |
|---|---|---|---|
| **01** | App page & **Install** | **New** | Open `https://github.com/apps/digitalworker-agent` in the **logged-out** view (or spare account if uninstalled) at `1280×800`. Capture showing the green **`Install`** button. |
| **02** | Select repo & confirm | **New** | In the **headed spare-account session**, open `https://github.com/apps/digitalworker-agent/installations/new`. Select **`Only select repositories`**, pick a repo, capture with **`Install`** visible (do not click Install). |
| **03** | Issue #27 drafted / opened with `@digitalworker` | **New** | Open `https://github.com/grandua/Digital-Worker-Demo/issues/27` (`1280×800`). Capture top fold showing title (`encapsulate: OOP encapsulation code-smell detector`), **`@digitalWorker`** mention, and plain-English task rules. *(Optional: capture `/issues/new` with Issue #27's exact title and `@digitalWorker` body typed without submitting, so the viewer sees the exact creation form -> Issue #27.)* |
| **04** | Upfront plan checkpoint | **New** | On Issue #27, scroll to the **`digitalworker-agent[bot]`** upfront plan checkpoint comment (`Proposed implementation:` + `Please approve the plan...`) scrolled cleanly above any `[****]` footer line. |
| **05** | Issue done & PR #29 linked | **New** | On Issue #27, scroll to the bottom of the completion comment (`5. Verification: ... 127/127 passed` + `linked PR: .../pull/29`) with the **`dw-done`** label visible on the right sidebar (below any `dw-blocked` history). |
| **06** | Merged PR #29 (`Conversation` / `Files changed`) | **New** | Navigate to `https://github.com/grandua/Digital-Worker-Demo/pull/29` (`Merged` badge + summary) and `https://github.com/grandua/Digital-Worker-Demo/pull/29/files` (clean Domain classes & unit tests). Capture 1–2 frames (keep total Agent GIF to 6–7 frames). *(Hold final frame 3.5s.)* |

**New captures needed:** **6–7 screenshots** (0 new GitHub Issues or PRs created).

---

## 5. Redaction & GIF Assembly

1. **Redaction:** Run `screenshot-redaction` on all newly captured `frames/*.png` (ensure spare-account usernames/emails/private repo names are redacted if shown, and zero `[****]` leaks or error banners appear).
2. **GIF Assembly (`py` + `Pillow 12.1.1`):**
   - **`py` + `Pillow 12.1.1`** are already installed and build animated GIFs directly from PNG frames (no video/audio tools needed).
   - Normalize frames to `1280×800`, draw the clean `Step X/N` header strip + target highlight box in memory (leaving raw `frames/*.png` untouched), quantize with adaptive palette (`optimize=True`), and save `<use-case>.gif` targeting **< 800 KB** each.
   - Visually inspect every final `.gif` and `frames/*.png` via `view_file` before embedding.

---

## 6. Folder & File Organization (New Files Only, By Use Case)

```text
C:\Work\Projects\digitalworker-docs\Sells-Sheet-Images\GitHub-Apps\
  Quickstart-Reviewer-Comment-To-Review\
    dw-reviewer-quickstart.gif
    frames\
      01-app-page-install.png
      02-select-repo-install.png
      03-pr16-comment-digitalworker-review.png
      04-pr16-reviewer-working-ack.png
      05-pr16-review-score-summary.png
      06-pr16-inline-critical-comment.png
  Quickstart-Agent-Issue-To-PR\
    dw-agent-quickstart.gif
    frames\
      01-app-page-install.png
      02-select-repo-install.png
      03-issue27-digitalworker-mention.png
      04-issue27-upfront-plan-checkpoint.png
      05-issue27-done-pr29-linked.png
      06-pr29-merged-and-files.png
```

---

## 7. Where to Embed on L0 & L1 (Source-of-Truth Files Only)

- **L0 — edit `C:\Work\Projects\DigitalWorker\Docs\Sales\Sell-Sheet.md`:**
  - Do **not** shrink GIFs into the 4-column `L0 Overview` lightbox table (`<table data-dw-gallery="L0 Overview">` at line 32) — 25%-width thumbnails make GitHub UI text unreadable and trigger the static-slide modal in `_includes/gallery-carousel.html`.
  - **Insert a 2-column (`50%` / `50%`) block right after line 29** (immediately below `"Three ways to use DigitalWorker:"` and above line 31 `<!--Gallery:-->`):
    - Left (`50%`): **DW Reviewer (~1 min, read-only)** — `./Sells-Sheet-Images/GitHub-Apps/Quickstart-Reviewer-Comment-To-Review/dw-reviewer-quickstart.gif` + **`Install DW Reviewer`** CTA link.
    - Right (`50%`): **DW Agent (~2 min, free trial)** — `./Sells-Sheet-Images/GitHub-Apps/Quickstart-Agent-Issue-To-PR/dw-agent-quickstart.gif` + **`Install DW Agent`** CTA link.
- **L1 — edit `C:\Work\Projects\DigitalWorker\Docs\Sales\Sell-Sheet-L1.md`:**
  - Under **`#### Get DigitalWorker Reviewer`** (right after line 470): embed `https://raw.githubusercontent.com/grandua/digitalworker-docs/main/Sells-Sheet-Images/GitHub-Apps/Quickstart-Reviewer-Comment-To-Review/dw-reviewer-quickstart.gif` (`max-width: 820px`).
  - Under **`###### GitHub Issues (Recommended for simpler onboarding)`** (right after line 486): embed `https://raw.githubusercontent.com/grandua/digitalworker-docs/main/Sells-Sheet-Images/GitHub-Apps/Quickstart-Agent-Issue-To-PR/dw-agent-quickstart.gif` (`max-width: 820px`).
- **Auto-synced outputs (do not edit manually):** `digitalworker-docs/ReadMe.md`, `digitalworker-docs/Sell-Sheet-L1.md`, and `digitalworker-docs/llms.txt` update automatically when `DigitalWorker` `develop` runs `sync-docs.yml`.
- **Untouched:** `MountIntoDocker/Docs/user-guide.md` and all existing images.

---

## 8. Acceptance Criteria

1. **No silent workarounds on blockers:** Any access limitation (including prospect-equivalent permissions/login walls), missing UI element, or defect encountered during execution is stopped and reported with exact repro steps rather than bypassed.
2. **New files only, organized by use case:** Both `.gif` files and all unannotated source PNGs in `frames/` exist at the exact paths in Section 6; zero existing files in `Sells-Sheet-Images/` are modified, overwritten, or deleted.
3. **Zero unintended GitHub side effects:** Zero new GitHub Issues, PRs, comments, or `grandua` app installation changes are created during screenshot capture.
4. **Continuity & trigger accuracy:**
   - `dw-reviewer-quickstart.gif` demonstrates installing DW Reviewer -> commenting **`@digitalworker review`** -> review summary & inline finding on **`grandua/dw-public-reviews` PR #16** start-to-finish.
   - `dw-agent-quickstart.gif` demonstrates installing DW Agent -> opening/specifying **`@digitalworker`** -> upfront plan -> `dw-done` -> merged PR on **`grandua/Digital-Worker-Demo` Issue #27 -> PR #29** start-to-finish.
5. **Visual & conversion quality verified:**
   - Every `frames/*.png` passes `screenshot-redaction` and is visually inspected via `view_file` (no personal emails/tokens, no `Provider stalled` error banner, no `dw-blocked`, no `[****]` or `WorkflowsMcp` leaks).
   - Both GIFs render at `1280×800`, 6–7 frames (~13–15s loop, ~3.5s hold on final payoff frame), with readable `Step X/N` top overlays and file size under **800 KB** each.
6. **Correct source-of-truth embeds:** Both GIFs are embedded in `C:\Work\Projects\DigitalWorker\Docs\Sales\Sell-Sheet.md` (2-column 50%/50% block after `"Three ways to use DigitalWorker:"`, not inside the 4-column `L0 Overview` table) and `C:\Work\Projects\DigitalWorker\Docs\Sales\Sell-Sheet-L1.md` (under Reviewer and Agent `Getting Started`), leaving auto-synced `digitalworker-docs/ReadMe.md`, `Sell-Sheet-L1.md`, and `llms.txt` untouched for `sync-docs.yml`.
