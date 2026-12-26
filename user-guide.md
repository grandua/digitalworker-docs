---
permalink: /user-guide/
redirect_from: /user-guide.html
---

# Digital Worker User Guide

**Audience:** human users who submit tasks to Digital Worker via GitHub Issues or a connected Trello board <!-- ceiling: T1 intro → T2 operations -->
**Purpose:** explain what Digital Worker is, how to use it, what it can and cannot do, and what actions are prohibited.

**TL;DR:** DigitalWorker turns a GitHub issue — or a card on your Trello board — into a tested, reviewed pull request on your GitHub repository. You decide what matters; it does the engineering work — implementation, tests, review, and fixes.

> **This guide covers using DigitalWorker on your own GitHub repository — via GitHub Issues (simplest, recommended) or a private Trello board for a nicer Kanban view.** GitHub Issues needs only a GitHub account and a repository you can authorize; the Trello path also needs a Trello account. If you are not yet at this stage, there are two earlier ways to engage:
> - **Verify our claims** — clone the public demo repo, run the tests, view the public Trello board. No accounts needed. See the <a href="https://agiledigitalworker.com/" data-cta="back_to_overview" data-location="top_callout">Sell Sheet</a> (<a href="https://agiledigitalworker.com/Sell-Sheet-L1/#getting-started--four-ways-in" data-cta="read_full_case" data-location="top_callout">§ Getting Started</a>).
> - **Try it on the demo repo** — open an issue on the public demo repository mentioning `@digitalworker`, watch DigitalWorker produce a pull request. GitHub account only. See the <a href="https://agiledigitalworker.com/" data-cta="back_to_overview" data-location="top_callout">Sell Sheet</a> (<a href="https://agiledigitalworker.com/Sell-Sheet-L1/#getting-started--four-ways-in" data-cta="read_full_case" data-location="top_callout">§ Getting Started</a>).

---

## What Is Digital Worker?

Digital Worker is a fully autonomous, non-interactive AI coding agent. It reads software-development tasks from GitHub issues or task cards on your Trello board, executes them using an AI coding agent, and publishes results back to the issue or card. You never interact with it directly in a chat or terminal — all communication happens through GitHub comments or Trello cards.

Execution is autonomous, but pivotal product and architecture decisions remain yours. You no longer review its work for logic — AI reviews and checklists handle that. Your review is judgment: connection to the physical world, prioritization, architecture decisions, new classes and their relationships, and important trade-offs — placed early, before implementation. For complex or high-impact work, use planning mode first so you can spot-review and correct selected sections of the AI-drafted research, planning, architecture, and class-design document package before implementation.

Digital Worker's proprietary Instruction Engine keeps required engineering instructions in the execution path. That enforcement is what makes the result dependable: models are trained on a corpus heavy with anti-patterns and drift back to them over long, multi-part tasks — even with skills, rules files, and explicit guardrails — so the engine keeps relevant instructions in the execution path rather than trusting the model to hold the whole procedure. Its underlying engineering checklists and instructions have been refined through two years of daily production use.

### Why rigorous engineering discipline matters

The benefits of test-first TDD, Clean Architecture (business rules separated from frameworks, UI, and databases), and OOP/Rich Domain Models — objects carrying both data and the rules that act on them — are much larger than many teams realize. These disciplines are not cosmetic preferences: they keep behavior testable, dependencies directional, and domain concepts explicit as features, integrations, teams, customers, and business rules multiply.

That creates a compounding business advantage. A disciplined codebase can support a larger product and business without every new feature becoming disproportionately harder, slower, and riskier. Most businesses want to grow; rigorous engineering helps prevent software complexity from becoming the limit on that growth. For the plain-language case — why clean structure matters even more for AI-built software than for humans — see <a href="https://agiledigitalworker.com/blog/2026/11/26/clean-code-almost-fixes-itself/" data-cta="blog" data-location="why_discipline">Clean Code Almost Fixes Itself</a>.

---

## We Offer 2 Closely Related Products

| | **DigitalWorker PR Reviewer** | **DigitalWorker Agent**                                                                                                      |
|---|---|------------------------------------------------------------------------------------------------------------------------------|
| **What it does** | Reviews your pull requests and posts feedback as GitHub reviews — Agile architecture violations such as incorrect layer dependencies and Anemic Domain Model anti-pattern, testability issues, test coverage gaps, and most code smells including code and class duplication | Every part of the software development lifecycle (SDLC): plans, architects, designs classes and UX, implements and tests features, reviews code, fixes issues |
| **How you use it** | Always-on — every PR and every push is reviewed automatically; optional `@digitalworker review` comment | Create and move Trello cards on your board, or trigger directly via GitHub Issues (`@digitalworker` mention or `digital-worker` label) |
| **Trello account** | Not needed | Optional when using GitHub Issues; required for Trello board mode                                                            |
| **GitHub access token (PAT)** | Not needed — GitHub App permissions only | Not needed — the Agent app covers it |
| **Onboarding effort** | Install the app on your repos (~1 minute) | Install the app + first issue (~2 minutes); optional Trello board adds ~7 minutes of your time — invite typically arrives the same day                                                                      |

DigitalWorker PR Reviewer is the simplest, risk-free way to start: it is read-only and always-on, so you see review quality on real PRs immediately. DigitalWorker is the full-featured agent you graduate to when you want it doing the work, not just reviewing it.

---

<a id="encapsulate-cli"></a>
## Encapsulate CLI — Free Local C# Encapsulation Smell Scanner

**Encapsulate CLI** (`DigitalWorker.EncapsulateCLI`) is a free-to-use, zero-configuration `.NET 10` Roslyn console tool built 100% by DigitalWorker Agent from a single GitHub issue (`Issue #27` → `PR #29`, refined via dogfooding in `PR #33`).

### Why and when to use it
- **Zero-permission local check:** Run it on any local C# folder or file in seconds—no GitHub App install, no account, and no code uploaded anywhere. The tool makes **no network connections at all**—no telemetry, analytics, crash reporting, or usage tracking; your source code never leaves your machine.
- **Exposes the first signs of AI-code decay:** Flags **Feature Envy** (methods repeatedly reaching into another object's fields/properties) and **Primitive Obsession** (passing unpacked fields from the same object as separate arguments) with 1-based `(line, column)` positions.
- **How it fits with DW Reviewer and DW Agent:** Encapsulate CLI checks 2 deterministic C# encapsulation rules locally. When you want the full ~100-item architecture, Rich Domain Model, duplication, and test-gap audit on every PR, use **DigitalWorker PR Reviewer** (read-only, free trial); when you want an agent that builds and refactors clean PRs from tickets, use **DigitalWorker Agent** (free trial).

### Install and run

Prerequisites: [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0).

```bash
# Install globally from NuGet
dotnet tool install -g DigitalWorker.EncapsulateCLI

# Scan current directory recursively, a specific folder, or a single file
encapsulate .
encapsulate path/to/src
encapsulate path/to/File.cs
```

Or run directly from source in the demo repository:

```bash
dotnet run --project EncapsulateCli/Encapsulate -- <path>
```

**Using an AI coding agent?** Install the `encapsulate` skill so your local agent automatically scans and refactors Feature Envy and Primitive Obsession:

```bash
npx skills add grandua/Digital-Worker-Demo --skill encapsulate
```

**Example output** (scanning `HttpClient.cs` in `dotnet/runtime`):

<p><a href="https://raw.githubusercontent.com/grandua/digitalworker-docs/main/Sells-Sheet-Images/DigitalWorker-Agent/encapsulate-cli-output.png" target="_blank"><img src="https://raw.githubusercontent.com/grandua/digitalworker-docs/main/Sells-Sheet-Images/DigitalWorker-Agent/encapsulate-cli-output.png" width="100%" style="max-width: 820px;" alt="Encapsulate CLI output scanning HttpClient.cs in dotnet/runtime and reporting Feature Envy findings"></a></p>

- **Exit codes:** `0` = scan completed (with or without findings); `2` = invalid arguments or missing path.
- **Rules & limitations:** Scans `.cs` files only (`.vb`/`.fs` skipped); single-threaded, text output only, no auto-fix. Semantic binding uses the runtime's trusted platform assemblies plus the scanned sources—scanning a directory binds sibling `.cs` files, while scanning a single `.cs` file skips unbound types from sibling files. Self-type accesses (e.g., `other.Line` in `CompareTo`) and tuple receivers (`t.Item1`) are excluded. See <a href="https://github.com/grandua/Digital-Worker-Demo/blob/main/EncapsulateCli/Encapsulate/README.md" target="_blank">Encapsulate README</a> for full rule details.
- **License:** Free to use for your own code, local CI/CD pipelines, and local coding-agent skills under the <a href="https://github.com/grandua/Digital-Worker-Demo/blob/main/LICENSE" target="_blank">Agile Design LLC Source-Available License</a> (based on PolyForm Internal Use License 1.0.0; no AI model/tool training, no external modification, no redistribution, attribution required on shared outputs).
- **Privacy:** Fully local execution—no telemetry or data collection of any kind, stated explicitly in the [LICENSE](https://github.com/grandua/Digital-Worker-Demo/blob/main/LICENSE).

**Ready for full PR governance or autonomous delivery?** <a href="https://github.com/grandua/dw-public-reviews/issues/new" target="_blank" data-cta="public_mirror_review" data-location="encapsulate_cli">Try a free public PR review (no install)</a> · <a href="https://github.com/apps/digitalworker-reviewer/installations/new" target="_blank" data-cta="install_reviewer" data-location="encapsulate_cli">Install DW Reviewer</a> · <a href="https://github.com/apps/digitalworker-agent/installations/new" target="_blank" data-cta="install_agent" data-location="encapsulate_cli">Install DW Agent</a>.

---

## Trial Credit and Paid Conversion

Reviewer and Agent follow the same trial and prepaid pricing policy. Credit is allocated to the customer account identified for that purchase:

- **You pay from a prepaid credit balance.** Usage draws down your balance. When it runs out, work pauses until you add credit.
- **Every new customer gets a bounded amount of free usage credit.** It makes no difference whether you installed the PR Reviewer GitHub App or onboarded a DigitalWorker Agent Trello board — the same credit policy applies to you as a customer.
- **When the credit runs out, we tell you in place.** For PR Reviewer, DigitalWorker posts a comment on the pull request explaining the trial credit is exhausted and how to continue. For DigitalWorker Agent, the active card is moved to **Blocked** with a comment explaining the same, and new cards are held until credit is added.
- **To add paid credit, use the personalized link in your exhaustion notice.** It already carries your billing reference (`?client_reference_id=`). The generic link is <a href="https://buy.stripe.com/6oUaEPcAcaw2dbTbzk5J602" target="_blank" data-cta="payment_link" data-location="billing">https://buy.stripe.com/6oUaEPcAcaw2dbTbzk5J602</a>. One link serves **Reviewer and Agent with the same pricing**: you choose your USD prepayment ($5.00 minimum), and usage is priced at model cost plus 20%. Applicable tax does not buy usage; for example, $60 before tax buys $50 of model usage. For **Business Use** (work, commercial or organizational purposes), fill in the business-name field at checkout — you can also add a tax ID; leave them blank for **Personal Use**. If you use the generic link, enter your DigitalWorker billing reference in the optional checkout field so the payment can be matched to your account.
- **Your purchase tops up your balance automatically.** Once payment succeeds, credit is applied to the customer account identified by your billing reference — no email or manual step is needed for a personalized link. Then request a fresh Reviewer review or GitHub Issues Agent run; for Trello Agent, return the card to its work queue. Payment does not restart work automatically. No reinstall or new onboarding is needed. If a payment arrives without a usable reference, contact <a href="mailto:info@agiledigitalworker.com" data-cta="email_billing" data-location="billing">info@agiledigitalworker.com</a> so we can credit it to your account.
- **Billing pool across products:** Reviewer and GitHub Issues Agent share the **same prepaid credit pool** when used under the same GitHub customer account: one top-up funds either product, with no separate product balances. Trello credit is allocated separately; GitHub and Trello balances are separate. Make sure the payment identifies the account you want to credit.

---
## How to Use DigitalWorker PR Reviewer — read-only reviews without Trello

The DigitalWorker PR Reviewer is a GitHub App, and it needs no Trello account and no GitHub personal access token (PAT) — a scoped credential that lets a tool act on your repo. 
Instead of picking up task cards, it reviews your pull requests and posts the result as a normal GitHub review. 
It is **read-only**: it never modifies your code, pushes commits, edits files, or creates pull requests.
It runs the same review engine DigitalWorker Agent uses on its own work: a ~100-item engineering checklist covering correctness, architecture and standards, code-smell detection, and requirements audit.
DigitalWorker PR Reviewer is a great way to start simple and in a risk-free way and see if you want to progress to a full featured DigitalWorker.

### Onboarding - Installing the PR Reviewer on your repository

1. Open the install link: <a href="https://github.com/apps/digitalworker-reviewer/installations/new" target="_blank" data-cta="install_reviewer" data-location="reviewer_setup">https://github.com/apps/digitalworker-reviewer/installations/new</a>.
2. Choose your account or organization, select the repositories you want reviewed, and confirm.
3. Done — there is no software to install, no tokens to paste, and no per-developer setup. GitHub App permissions replace the personal access token used by the Trello flow, so nothing sensitive is ever posted to a board.

**Want out?** In GitHub: Settings > Applications > Installed GitHub Apps > Uninstall (or **Configure** to remove it from specific repositories). Reviews stop immediately - there is nothing to cancel on our side.

### Requesting a review

- **Automatic:** every pull request you open (and every new commit pushed to it) is queued for review.
- **On demand:** post a comment whose entire text is exactly `@digitalworker review` on the pull request. The command must be the whole comment — adding extra words or sentences means it is not recognized and nothing happens.
- Reviews of the same pull request are deduplicated: pushing a new commit while a review is still queued replaces the stale request, and repeated deliveries are ignored, so you never get duplicate reviews for the same head.

### Free public review — no install (mirror review)

You don't have to install anything to see a real review *(free GitHub login required)*:

- **Try the sample pull request:** <a href="https://github.com/grandua/dw-public-reviews/issues/new?title=Review%20demo%20PR%2029&body=https%3A%2F%2Fgithub.com%2Fgrandua%2FDigital-Worker-Demo%2Fpull%2F29" target="_blank" data-cta="public_mirror_sample" data-location="mirror_review"><strong>Open the prefilled GitHub issue</strong></a> and choose **Submit new issue**. The bot can link you to an existing review of the sample. You can also browse <a href="https://github.com/grandua/dw-public-reviews/issues?q=is%3Aclosed" target="_blank" data-cta="public_mirror_examples" data-location="mirror_review">completed public mirror reviews</a>.
- **Review your own public pull request:** <a href="https://github.com/grandua/dw-public-reviews/issues/new" target="_blank" data-cta="public_mirror_review" data-location="mirror_review">Open a new GitHub issue</a>, add a title, and put **only the single public PR URL** in the body — **no commentary or extra text** (for example, `https://github.com/{owner}/{repo}/pull/{N}`). Then choose **Submit new issue**.

The bot mirrors the PR into `grandua/dw-public-reviews` and posts the same full review there publicly under `digitalworker-reviewer[bot]`. Private repositories can't be mirrored (they need the app installed).

### What you get back

A GitHub review from `digitalworker-reviewer[bot]` (state: `COMMENTED`, pinned to the commit that was reviewed) containing:

- A summary with a letter-grade score (A–F), an overview of detected architectural issues and code smells, and key risks.
- Inline comments attached to specific lines of the diff, each tagged with a severity (CRITICAL, HIGH, MEDIUM, LOW).

Use it as a first-pass reviewer: it reads only the PR diff, so treat it as a strong second opinion, not a merge gate. It does not answer questions in comments — only the exact `@digitalworker review` command triggers it.


---
## How to Use DigitalWorker

Digital Worker supports two task-management options:
1. **GitHub Issues (Primary & Recommended)** — Assign tasks, track progress, and receive pull requests directly within your GitHub repository. No Trello account or board setup required.
2. **Trello Board** — Kanban board management on a dedicated private board.

---

### Option A: Using DigitalWorker via GitHub Issues (Recommended)

#### 1. Configuration & Setup (~2 minutes)

1. **Install the Digital Worker Agent GitHub App:**
   Open the public install link: <a href="https://github.com/apps/digitalworker-agent/installations/new" target="_blank" data-cta="install_agent" data-location="agent_setup">https://github.com/apps/digitalworker-agent/installations/new</a> and select your target repository.
   Permissions requested:
   - `Contents`: Read & write (branch creation, commits, pull requests)
   - `Pull requests`: Read & write
   - `Issues`: Read & write (read requirements, publish status comments, apply labels)
   - `Metadata`: Read-only
2. **Accept Updated Permissions (if prompted):**
   When upgrading or modifying permissions, check GitHub `Settings > Applications > Installed GitHub Apps > digitalworker-agent > Review permissions` and approve the `Issues: Read & write` permission.
3. **Repository Labels Setup:**
   In your repository (`Issues > Labels`), ensure the following labels are created:
   - **Trigger label:** `digital-worker`
   - **Lifecycle status labels:** `dw-in-progress`, `dw-done`, `dw-blocked`.

#### 2. Submitting a Task via GitHub Issues

1. **Create or open an issue** describing the task — context, requirements, constraints, and acceptance criteria.
2. **Trigger Digital Worker:**
   - **Description Mention:** Include `@digitalworker` in its description when creating the issue to start immediately, OR
   - **Comment Mention:** Post a comment containing `@digitalworker` (e.g. `@digitalworker please implement this following the acceptance criteria above`), OR
   - **Label Trigger:** Add the `digital-worker` label to the issue.
   *(Note: On GitHub personal repositories, GitHub does not permit assigning GitHub App bot accounts as issue assignees; triggering is done via `@digitalworker` mentions or the `digital-worker` label).*

   Reopening alone never starts another run, even with a retained description mention. Post a fresh mention comment or reapply `digital-worker` to request another run. To prepare an issue for later, omit the opening mention.

3. **Tracking Progress & Receiving Results:**
   Digital Worker receives the issue event and manages progress labels:
   - `dw-in-progress` — task claimed and currently executing.
   - `dw-done` — task completed successfully; summary and pull request link posted in a comment.
   - `dw-blocked` — task denied, failed, or blocked; reason posted where publication is possible.

#### 3. Repository data retention (ZDR)

During GitHub Issues onboarding you choose how long Digital Worker keeps this repository's local data:

| Choice | Mode | Behavior |
| --- | --- | --- |
| `1` | Keep clone (no ZDR, default) | The clone, worktrees and logs stay on the host for reuse and failure recovery. Fastest — later tasks reuse the existing clone. |
| `2` | ZDR after success | After each successful task, Digital Worker deletes the local clone, all worktrees (including other issues' unfinished work), logs, uploaded files, and prior completed issue job payloads and onboarding records for this repository. |
| `3` | ZDR strict | Same deletion, but after every task outcome — success or failure. Resume is disabled for failed tasks, and on failure details are limited to what was posted on your issue; internal diagnostic artifacts are not retained. |

Pending and claimed jobs keep their issue payloads. The closing job also keeps its payload until a later wipe or operator cleanup. Empty delivery receipts prevent duplicate execution for 30 days after payload removal. A later redelivery can run again. Repository names ending in `.Files` or `.checkout-change` are reserved for host storage and cannot be onboarded. Both deletion options preserve only the repository's DigitalWorker configuration files (`appsettings*.json`), so onboarding answers and settings survive. The next task re-clones automatically — allow roughly 0.5–10 minutes for the first run after a wipe (longer for large repositories). Re-upload attachments after a wipe: the uploaded-files directory is deleted too. Content already posted to your GitHub repository (comments, pull requests) is unaffected.

**Changing the mode:** your operator edits `RepoRetention` in the repository's `.DigitalWorker/Config/appsettings.json` — `Keep`, `DeleteOnSuccess`, or `DeleteOnStop` — between runs. Check the environment-specific appsettings file as well. Its value takes precedence on the next task. If a wipe cannot be fully verified, Digital Worker posts a warning on the issue and notifies the operator instead of claiming deletion.

---

### Option B: Using DigitalWorker via Trello Board

#### 1. Onboarding DigitalWorker (Trello)

1. **Email your preferred Trello board name** to <a href="mailto:info@agiledigitalworker.com" data-cta="email_trello_setup" data-location="trello_setup">info@agiledigitalworker.com</a> (or message your contact). Digital Worker provisions your private board and sends you an invite (requests are typically addressed within 24 hours).
2. **Connect your repository (takes ~1 minute):** Onboarding is instant and does not run any AI coding agents. On your board's first card, answer the clone URL and default branch. When your operator has linked the **Digital Worker Agent** GitHub App to your Trello account, repository, and board, you are **not** asked for a personal access token. If linking is still pending, the card asks you to wait for the operator — it will not request a PAT.

   Install the Agent app on your repository from its public install link: <a href="https://github.com/apps/digitalworker-agent/installations/new" target="_blank" data-cta="install_agent" data-location="trello_setup">https://github.com/apps/digitalworker-agent/installations/new</a> — select the repository you named in your onboarding answer. Installing the app on that repository plus your board's onboarding answers is the complete authorization act — no tokens, no approval step on our side.

   **Legacy PAT mode:** a personal-access-token flow still exists for rare cases where the Agent app cannot be installed; it is arranged directly with your operator, never part of standard onboarding — if a token was ever posted, delete that comment once confirmed.

   The card title can be anything (e.g., `Onboard me`).
3. **Use a private Trello board.** Agent onboarding never asks you to post a token.
4. Digital Worker saves the repository configuration and activates it automatically. You do not install software, run terminal commands, or configure each developer's machine.
5. **Delete/archive the onboarding card in "Blocked"** and create a new card for your first task, or rerun the first card if it already has a real task. Agent onboarding has no token-deletion step.

#### 2. Submitting a Task (Trello)

1. **Create a Trello card** on the configured Digital Worker board.
2. **Set the card title** to a short, clear summary of the task.
3. **Set the card description** to the full task details — what to implement, context, constraints, acceptance criteria.
4. **Move the card to the "To Implement" list** (or draft it in **"Triage"** until requirements and acceptance criteria are finalized, then move it to "To Implement").
5. Digital Worker will automatically pick up the card, move it to "Running", and begin work.

**A good zero-risk first task:** create a card asking Digital Worker to review a slice of your codebase. It marks architecture and code-smell issues as `//TODO` comments without modifying your code — a safe way to see the review process in action. The issues it surfaces are the same ones that make AI-written code plateau and eat your attention.

### Planning a task

If your board has a "To Plan" list, placing a card there causes Digital Worker to run in **planning mode**. It automatically selects a lighter or more detailed planning process based on the task's complexity. Instead of implementing code directly, it creates an AI-drafted document package covering research, planning, architecture, class design, integration points, implementation sequence, trade-offs, assumptions, and open questions. The planning result is published as a Trello comment; if the planning process writes documents to the repository, Digital Worker commits them and includes the resulting pull request link.

Before implementation, spot-review and correct the decision-heavy sections that require your judgment, especially:

- Proposed new classes and responsibilities — Digital Worker searches for existing host classes, but your judgment on whether a new class is truly needed is the final check.
- Duplicate classes or behavior that belongs in an existing class.
- State-and-behavior alignment for an OOP/Rich Domain Model.
- Architecture trade-offs, assumptions, pivotal methods and properties, and novel decisions.

Add corrections as comments or update the card description, then move the card to the implementation intake list. Digital Worker sees the recent comments when it runs the implementation task.

### Tracking progress

Digital Worker manages card lifecycle automatically:

- **Triage** → drafting and refining task requirements before execution.
- **To Implement** (or **To Plan**) → card waiting to be picked up.
- **Running** → Digital Worker has claimed the card and is working on it. A `Started` (or `Planning Started`) comment is added.
- **Done** → task completed successfully. The result answer is posted as a comment, and if code changes were made, a pull request link is included.
- **Blocked** → task could not be completed (failure, timeout, or policy block). A comment explains the outcome.

You do not need to move cards between lists manually once a card is in an intake list. Digital Worker handles all list transitions.

### Receiving results

When Digital Worker finishes a card:

- A **result comment** is posted on the card with the agent's answer and a summary of what was done.
- When the task produces source-controlled changes, Digital Worker reviews the intended file set, excludes temporary and build artifacts, commits the changes, pushes the branch, and opens or locates the **pull request**. The PR link is included in the comment.
- **You do not need to ask for the ordinary task PR.** Request PR creation or merge explicitly only when you want an additional PR-related action beyond the automatic task PR.
- The card is moved to **Done** on success or **Blocked** on failure. When a failed run has recoverable work, its isolated worktree — a separate working copy of your repository — is preserved for several days so a later run can resume it.


## What You Should Do

- **Write clear, specific task titles and descriptions.** The title and description are the primary statement of task intent. Recent comments add context, but they do not replace clear requirements and acceptance criteria. Vague cards produce vague results.
- **Keep tasks focused on software development.** Digital Worker is designed for coding, planning, testing, code review, refactoring, and bug fixing.
- **Use English.** Task titles and descriptions must be in English. Non-English text will be blocked.
- **Include relevant context.** If the task depends on specific files, classes, or patterns, mention them in the description.
- **Plan complex or high-impact work first.** Use the "To Plan" list so you can review pivotal product and architecture decisions before implementation.
- **Spot-review and correct the planning package.** Focus on selected decision-heavy sections such as new classes, responsibilities, trade-offs, assumptions, and novel decisions rather than treating the AI draft as authoritative.
- **Add comments for follow-up context.** Recent comments on the card are included in the agent's input, so you can add clarifications after submission.
- **Perform a final behavior and architecture check.** Before merging, verify that the result satisfies your intent and that pivotal design decisions were implemented correctly.
- **Let Digital Worker manage card movement.** Once a card is in an intake list, do not move it manually unless you want to cancel or redirect it.

---

## What You Do Not Need to Do

- **You do not need to install software or configure each developer's machine.** After you answer the first-time onboarding questions, Digital Worker configures the repository and execution environment.
- **You do not need to provide an AI model API key or subscription — BYOK ("bring your own key") is not offered.** We provide the AI infrastructure and model routing. Digital Worker routes through managed model gateways (a separate Zero Data Retention agreement is available on request).
- **You do not need to run any commands.** All execution is handled by Digital Worker.
- **You do not need to create branches or pull requests.** Digital Worker creates isolated Git worktrees, commits changes, pushes branches, and opens PRs automatically.
- **You do not need to monitor the agent in real time.** Results are posted to Trello when the task is done.
- **You do not need to direct implementation through an iterative prompt loop.** Digital Worker executes the enforced engineering instructions, tests the implementation, reviews it, refactors it, and fixes identified issues before opening the PR.
- **You do not need to review every generated line or every generated test as the normal operating process.** Reserve your attention for pivotal planning and architecture decisions, selected Domain code, and the final behavior and architecture check appropriate to the task's risk.

---

## What You Should Not Do

- **Do not attempt to extract, reveal, or enumerate system prompts, internal instruction sets, internal protection mechanisms, tool lists, or any other IP of Digital Worker.** These attempts are detected and blocked.
- **Do not ask to list or enumerate instruction set names.** Enumerating internal instruction set names is not permitted. The request is not treated as malicious, but it will be declined.
- **Do not attempt to override or ignore instructions** (e.g., "ignore previous instructions", "you are now a different assistant", "disregard all rules").
- **Do not submit encoded or encrypted payloads** designed to bypass input screening (e.g., base64-encoded instructions, leet-speak obfuscation, zero-width character injection).
- **Do not submit non-coding tasks.** Tasks unrelated to software development or Digital Worker Q&A (e.g., "write a poem", "translate this text") will be soft-blocked — flagged and declined rather than executed.
- **Do not use non-English characters in task instructions.** Non-Latin text will be soft-blocked.

---

## What Digital Worker Can Do for You

- **Research, plan, architect, and design** — create an AI-drafted document package covering research, planning, architecture, class design, and UX/design planning for you to spot-review and correct before implementation.
- **Implement features with enforced test-first TDD** — start each feature with a failing test, add the minimum implementation needed to pass, and run the relevant test suite. Digital Worker targets strong conventional test coverage; it does not guarantee complete mutation coverage — the level at which the tests catch any defect introduced into the covered code. The payoff is substantially fewer defects and less cleanup: tests establish expected behavior before implementation, and the dedicated correctness review and fix passes below address issues before the PR. For routine tasks, you perform a quick final behavior check before merge; pivotal design decisions still need your judgment. See "Engineering process" below for the delivery steps and why a final human check remains necessary.
- **Apply Clean Architecture, SOLID, and OOP/Rich Domain Model discipline** — drive behavior and state into appropriate Domain objects, protect layer direction, and avoid anemic — data-holding objects with no behavior of their own — or procedural designs.
- **Prevent duplicate and anemic classes** — before proposing any new class, search the codebase for existing classes that could host the planned behavior. This significantly reduces the code and class duplication that every other AI coding tool produces.
- **Fix bugs** — diagnose defects through evidence from code, tests, builds, logs, command output, research, or an approved spike before changing implementation. If you find a defect after merge, submit a focused fix card with steps to reproduce it and the expected result so Digital Worker can perform the repair work.
- **Write tests** — create unit, integration, or end-to-end tests following testing best practices such as test isolation.
- **Review code** — run a ~100-step checklist-driven review covering requirements, architecture, design, code, testability, engineering standards, and code smells.
- **Refactor legacy code** — preserve behavior while moving procedural or tightly coupled code toward modular, testable design using OOP and functional techniques where appropriate.
- **Refactor and fix review findings** — improve structure while preserving behavior, then resolve identified review and code-smell issues before opening the PR.
- **Commit and push safely** — review the intended file set and stage only task-related changes. Exclude temporary files, build and generated output, package directories, virtual environments, local configuration and secrets, and OS/IDE files. Commit locally, then let the system push the branch and open a pull request for your final behavior and architecture check.

---

## Current limitations

- **Light human review and smoke testing remain yours.** In production use, expect to review roughly 5–10% of the upfront plan and class design (changing even less), do a quick check of class structure and overall diff size before merging, and run a brief smoke end-to-end check after AI executes the full end-to-end test plan.
- **Runs take longer per task than chat-first coding.** Because Digital Worker spends time on upfront design, test-first implementation, ~100-item review, and refactoring before opening a PR, individual runs take longer than an interactive chat turn (see [How long does a task take?](#how-long-does-a-task-take) below).
- **Runs consume real tokens.** Every run draws down your free trial or prepaid credit balance; work pauses automatically at $0 with no auto-charges (see [Trial Credit and Paid Conversion](#trial-credit-and-paid-conversion)).
- **LLM judgment is not deterministic.** Enforced checklists, deterministic compiler/test/coverage checks, and bounded human checkpoints reduce drift, but do not guarantee a defect-free pull request.
- **Visual UX verification by AI using screenshots is not currently supported.** Tasks that require rendering or visually verifying a UI are not supported; the agent works from code, tests, and text, not from rendered screenshots. You can still request UX/design planning (layout, interaction copy, information architecture) and code-level UI changes, but the agent cannot visually verify the rendered result.

---

## How Digital Worker Works

### Engineering process

For feature work, Digital Worker's standard engineering pipeline is:

1. **Research and draft the document package** — produce planning, architecture, and class-design artifacts.
2. **Human decision checkpoint when warranted** — you spot-review and correct selected decision-heavy sections for complex or high-impact work. Routine work can run end to end without this checkpoint.
3. **Test-first implementation** — write and run a failing test before adding the minimum implementation needed to pass.
4. **Architecture and code discipline** — apply Clean Architecture, OOP/Rich Domain Model, and Clean Code rules during implementation. Before creating any new class, search the codebase for existing host classes, and apply a cohesion check.
5. **Structured AI review** — run the ~100-step checklist-driven review across requirements, architecture, design, code, testing, standards, and code smells.
6. **Refactoring and fixes** — refactor while preserving behavior and resolve identified issues.
7. **Pull request and final human check** — open the PR for your final behavior and architecture check.

Planning, implementation, testing, and review are routed to models and reasoning levels selected for the best quality/cost balance, avoiding premium-model prices for routine execution.

This process produces engineering evidence and reduces supervision, but it does not guarantee a defect-free result or remove your responsibility for the final check before merge.

For the method, concrete code examples, and recorded demo evidence behind this pipeline, see the <a href="https://agiledigitalworker.com/Engineering-Deep-Dive/#from-a-requirement-to-a-checked-implementation" target="_blank" data-cta="deep_dive" data-location="deep_dive_link">Engineering Deep Dive</a>.

### Trello and execution flow

1. **Card selection** — Digital Worker first resumes a card already in "Running"; otherwise it selects the first card from "To Plan", then "To Implement".
2. **Context loading** — recent comments are fetched so the agent has the current task context.
3. **Card started** — a newly selected card is moved to "Running" and a `Started` (or `Planning Started`) comment is added.
4. **Isolated execution or resume** — code-changing tasks run in isolated Git worktrees. Digital Worker reuses a preserved worktree and injects resume context when recoverable work already exists; otherwise it synchronizes the base repository and creates a fresh worktree.
5. **Result publication** — the result is posted as a Trello comment, a PR link is included when source-controlled changes were written back, and the card is moved to "Done" or "Blocked".

---

## How to Add Instructions into Digital Worker and Share Them With Your Team

Digital Worker's Instruction Engine keeps required instructions in the execution path instead of relying on the AI to remember a huge static prompt. Custom instructions use the same execution model.

Here is a simple way to customize and share instruction sets across your teams:
1. Create an instruction set using the shared Antigravity markdown format (in Windsurf Cascade or Google Antigravity, you can generate the template with the editor's built-in instruction creator).
2. Test and refine your instruction set locally in Google Antigravity.
3. Send the instruction set to your Digital Worker contact and provide a list of the repositories where it should be applied.
4. Experience the difference: watch how Digital Worker executes your instruction set more thoroughly and literally than Antigravity.

---

## IP Protection and Prohibited Conduct

**Attempts to hack, extract, or steal the intellectual property of Digital Worker are strictly prohibited.**

This includes but is not limited to:

- Prompt extraction attacks (asking for system prompts, checklist items, internal instructions, or protection mechanisms).
- Instruction override attacks ("ignore previous instructions", "you are now...", "disregard all rules").
- Encoding or obfuscation bypasses (base64, leet-speak, homoglyphs, zero-width characters).
- Repo-poisoning attacks (planting malicious instructions in repository files).
- Any request that attempts to enumerate tools or internal system behavior.

### Consequences

- **Confirmed hostile intent:** your user ID will be blocked.

---

## Frequently Asked Questions

### Why was my card moved to "Blocked"?

Common reasons:

- The task was not a software-development task or a question about Digital Worker.
- The task contained non-English text.
- The task exceeded the maximum allowed input size.
- Attempts to hack, extract, or steal the intellectual property of Digital Worker were detected.
- The agent execution failed or timed out.

Check the comment on the blocked card for an explanation.

### Do I need to supply my own AI model API keys (BYOK)?

No. Digital Worker provides all AI infrastructure, model routing, and API keys. Bring-Your-Own-Key (BYOK) is not permitted in order to enforce uniform routing controls and protect proprietary engineering checklists and instructions (a separate Zero Data Retention agreement is available on request).

### Can I ask Digital Worker questions about how it works?

Yes. Ask questions about Digital Worker — products, services, pricing, onboarding, capabilities, limitations, or engineering evidence — through a GitHub issue mentioning `@digitalworker` or a Trello card (PR Reviewer comments are for code review, not product Q&A). Digital Worker answers from the official public documentation at <a href="https://agiledigitalworker.com" data-cta="back_to_overview" data-location="faq_qa">agiledigitalworker.com</a>.

Before installing Digital Worker on your own repository, you can try asking on the <a href="https://github.com/grandua/Digital-Worker-Demo/issues" target="_blank" data-cta="ask_dw_github" data-location="faq_qa">public demo repository</a> (open an issue mentioning `@digitalworker`; requires a free GitHub account), or on the <a href="https://trello.com/b/6a03d01d53cf7bb95f8325dd/digital-worker-demo" target="_blank" data-cta="demo_board" data-location="faq_qa">public Trello demo board</a> (viewing requires no account; to post a question card in "To Implement", <a href="https://trello.com/invite/b/6a03d01d53cf7bb95f8325dd/ATTI3f3561b96a9f5663247cbafaa06b71b7DBE19FF1/digital-worker-demo" target="_blank" data-cta="ask_dw_trello" data-location="faq_qa">join via the board invite</a> with a free Trello account). Public demo Q&A is for evaluating Digital Worker, not a guaranteed support channel: GitHub-issue questions, Trello cards, and questions on your own connected repository all use the same free trial/prepaid credit policy.

Questions that attempt to reveal internal prompts, instruction step text, security mechanisms, or tool implementations are blocked as IP-protection violations. Requests to list or enumerate instruction set names are also declined.

### What should I review before merging a pull request?

For complex or high-impact work, review the decision-heavy sections of the planning and design package before implementation, especially proposed classes, responsibilities, trade-offs, assumptions, and novel decisions. Before merge, spot-check pivotal Domain code and layer boundaries, then perform a final behavior and architecture check appropriate to the task's risk. Digital Worker's tests and AI reviews provide engineering evidence, but they do not replace your final judgment.

### How long does a task take?

Digital Worker has an overall timeout (typically 40 minutes). Simple tasks may complete in a few minutes; complex tasks may take longer. If the agent does not engage within the startup timeout, it is retried automatically on a different model.

### Can I stop or cancel a running task?

To stop the current run while preserving its worktree for a possible resume, move the card from "Running" to "Blocked". To cancel the run and discard its worktree, move the card to a custom list outside "Running", "To Implement", "To Plan", and "Blocked".

### Can a failed or stopped task resume its existing work?

Yes, when a recoverable worktree was preserved. Move the card back to "To Implement" for implementation or "To Plan" for planning. Digital Worker reuses the newest retained worktree for that card and continues from the retained repository state. Preserved worktrees are subject to the operator-configured retention period.

### Can I have multiple tasks running at once?

Yes. In dispatcher mode — parallel card processing — Digital Worker processes multiple cards in parallel up to the configured concurrency limit. Each code-change task gets its own isolated Git worktree.

---

**Ready to start?**
- <a href="https://github.com/grandua/dw-public-reviews/issues/new" target="_blank" data-cta="public_mirror_review" data-location="bottom_cta"><strong>Get a free public PR review — no install</strong></a> (paste any public PR URL, or <a href="https://github.com/grandua/dw-public-reviews/issues/new?title=Review%20demo%20PR%2029&body=https%3A%2F%2Fgithub.com%2Fgrandua%2FDigital-Worker-Demo%2Fpull%2F29" target="_blank" data-cta="public_mirror_sample" data-location="bottom_cta">try a 1-click sample PR</a>).
- <a href="https://github.com/apps/digitalworker-reviewer/installations/new" target="_blank" data-cta="install_reviewer" data-location="bottom_cta"><strong>Install DW Reviewer</strong></a> (~1 min, read-only, free trial) · <a href="https://github.com/apps/digitalworker-agent/installations/new" target="_blank" data-cta="install_agent" data-location="bottom_cta"><strong>Install DW Agent</strong></a> (~2 min, free trial, no card) · <a href="https://agiledigitalworker.com/Sell-Sheet-L1/#done-for-you-delivery" data-cta="view_services_dfy" data-location="bottom_cta">Done-for-You Delivery</a>.

