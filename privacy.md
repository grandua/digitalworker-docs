---
permalink: /privacy/
redirect_from: /privacy.html
title: "Privacy Policy — DigitalWorker"
description: "How Agile Design LLC collects, processes, and deletes GitHub, Trello, and billing data for DigitalWorker."
---

# Privacy Policy — DigitalWorker

**Effective Date:** December 18, 2026  
**Controller:** Agile Design llc ("Agile Design", "we", "us") — New York, NY, USA  
**Contact:** [info@agiledigitalworker.com](mailto:info@agiledigitalworker.com)  
**Scope:** **DigitalWorker Reviewer**, **DigitalWorker Agent**, related GitHub Apps, and optional Trello workflows.

**Standalone Local Tools:** Command-line tools distributed separately under the Agile Design LLC Source-Available License — currently **Encapsulate CLI** (`DigitalWorker.EncapsulateCLI`) — are not part of the Service described in this Policy. They run entirely on your machine, make no network connections, and collect no Personal Data, usage statistics, or telemetry of any kind; your source code never leaves your machine. They are governed by their own [LICENSE](https://github.com/grandua/Digital-Worker-Demo/blob/main/LICENSE), not this Policy.

Agile Design llc is solely responsible for the collection, processing, privacy, security, and integrity of Personal Data collected by DigitalWorker. GitHub, Inc. does not control and is not responsible for Agile Design llc's handling of data transmitted to DigitalWorker.

---

## 1. Data We Receive and Process

Depending on how you use DigitalWorker, we may process:

1. **GitHub App & Marketplace Data:** GitHub account or organization login, numeric account/installation IDs, account or billing email addresses when GitHub provides them, repository identifiers, granted permissions, Marketplace plan lifecycle events, pull-request diffs/metadata/comments (for read-only Reviewer), and issue/branch/PR content (for Agent).
2. **Optional Trello Data:** If you connect a Trello workflow, board identifiers, card content, comments, and member identifiers provided via the Trello API.
3. **Billing References:** If you purchase optional paid credits or services, our payment processor (such as Stripe) provides transaction references, payment status, billing contact details such as customer email, and amounts. We do not receive or store full payment-card numbers.

---

## 2. Purpose Limitation, No Model Training & No Sale of Data

We process Personal Data and repository content solely to provide, operate, secure, and bill requested DigitalWorker functionality, prevent abuse/intellectual-property misuse, and respond to support or legal requests.

- **No AI Model Training:** Agile Design llc does **not** use your prompts, completions/outputs, repository code, pull-request diffs, or GitHub Issues to train, fine-tune, or improve any AI or machine-learning models. *(Upstream third-party model routing and inference providers process task inputs under the terms described in Section 3.)*
- **Task Execution & Local Cleanup:** For repositories connected via GitHub Issues, you choose a per-repository retention mode during setup:
  - **Keep clone (default):** Keeps the local repository checkout for faster reuse and failure recovery until uninstallation or deletion under Section 4.
  - **Zero Data Retention (ZDR) after success:** After each successful task, deletes the local repository clone, worktrees, task logs, uploaded files, and prior completed issue task/onboarding records for that repository.
  - **Zero Data Retention (ZDR) strict:** Deletes that same local repository data after every task outcome (success or failure), which disables automated resume for failed tasks.

  In both Zero Data Retention (ZDR) modes, only your repository's DigitalWorker configuration is kept so the next task can re-clone automatically without re-onboarding. Content already posted to your GitHub repository (such as comments and pull requests) is unaffected. Repositories using the default mode, as well as Trello workflows, retain local checkouts for reuse and failure recovery until uninstallation or deletion under Section 4. DigitalWorker does not maintain a long-term archive of prompts or GitHub Issue payloads; temporary operational records are deleted when no longer needed for active execution or troubleshooting (and within the 30-day window in Section 4).
- **No Sale or Ad Sharing:** We do **not** sell Personal Data or use Personal Data or repository content for third-party advertising.

---

## 3. Third-Party Subprocessors, Model Routing & Zero Data Retention (ZDR)

- **Upstream LLM Routing & Inference — Zero Data Retention (ZDR) Enabled:** Prompts, code diffs, and task context are transmitted through third-party AI model routing providers (such as OpenRouter) solely to generate reviews, plans, and code changes. DigitalWorker configures OpenRouter with **Zero Data Retention (ZDR)** enabled so requests route only to ZDR-eligible downstream inference endpoints—meaning OpenRouter and participating inference providers are configured not to retain prompts or outputs after processing or use them for model training (subject to operational request metadata and mandatory safety/legal screening under OpenRouter's and the applicable provider's published policies).
- **DigitalWorker Retention & Task-Level Zero Data Retention (ZDR):** On DigitalWorker's own infrastructure, task data is retained and deleted as described in Sections 2 and 4. When you select a ZDR mode ("ZDR after success" or "ZDR strict") for a repository during GitHub Issues onboarding, Agile Design llc is contractually obligated under our [Terms of Service](/terms/) and this Privacy Policy to enforce that selected ZDR behavior automatically—deleting the local repository clone, worktrees, task logs, uploaded files, and prior completed issue task/onboarding records after qualifying task outcomes (or pausing workspace reuse, alerting our operator, and posting a warning on the issue if automated cleanup cannot be verified). This task-level ZDR commitment applies to DigitalWorker's repository workspace and task records as described in Sections 2 and 4, and does not apply to content already posted to your GitHub repository, data held by GitHub, metadata-only operational/security logs (which do not store source code or issue bodies), minimal delivery deduplication IDs (without issue content), or upstream model-provider processing described above.
- **Platform Integrations & Hosting:** GitHub, Trello (if used), and payment processors process data under their own terms and privacy policies. DigitalWorker infrastructure is hosted in the **United States**; other subprocessors may process data in the United States or other countries where they operate, as described in their privacy terms.

---

## 4. Security, Retention & Deletion

- **Safeguards:** We use HTTPS/TLS in transit, signed webhook verification, scoped GitHub App installation tokens, isolated execution environments, and access controls reasonably designed to protect data against unauthorized access or disclosure.
- **Stopping Access:** Uninstall either GitHub App anytime via **GitHub Settings > Applications > Installed GitHub Apps > Uninstall** to stop all future repository access immediately.
- **Deletion of Customer and Personal Data (30 Days):** Temporary task data is deleted when no longer needed for active execution or troubleshooting. Upon Marketplace plan cancellation, GitHub App uninstallation, termination of the relationship, or a deletion request emailed to [info@agiledigitalworker.com](mailto:info@agiledigitalworker.com), Agile Design llc stops processing and deletes customer data and Personal Data received from GitHub that DigitalWorker stores within **30 days**. This excludes content already posted back into your own GitHub repositories, irreversibly anonymized operational/security records, and financial/legal records required by law.
- **Per-Repository Retention Modes:** The retention mode chosen during GitHub Issues setup is stored in the repository's DigitalWorker configuration and can be changed by contacting [info@agiledigitalworker.com](mailto:info@agiledigitalworker.com) (or your operator). To keep pending work reliable and prevent duplicate runs, queued or in-progress tasks (and the completing task's record until the next cleanup or the 30-day window above) may remain temporarily, and minimal delivery identifiers (without issue content) are kept for up to 30 days for deduplication. If automated cleanup cannot be verified, DigitalWorker pauses reuse of that repository workspace, alerts our operator, and posts a warning on the issue rather than confirming deletion.
- **GDPR / UK GDPR / CCPA:** Residents of the EEA, UK, Switzerland, and California may email [info@agiledigitalworker.com](mailto:info@agiledigitalworker.com) to request access, correction, or deletion of Personal Data. Cross-border transfers rely on appropriate contractual safeguards.

---

## 5. Contact & Updates

Questions or privacy requests: [info@agiledigitalworker.com](mailto:info@agiledigitalworker.com) · [Support](/support/) · [Terms of Service & EULA](/terms/)
