---
permalink: /privacy/
redirect_from: /privacy.html
title: "Privacy Policy — DigitalWorker"
description: "How Agile Design LLC collects, processes, and deletes GitHub, Trello, and billing data for DigitalWorker."
---

# Privacy Policy — DigitalWorker

**Effective Date:** December 9, 2026  
**Controller:** Agile Design llc ("Agile Design", "we", "us") — New York, NY, USA  
**Contact:** [info@agiledigitalworker.com](mailto:info@agiledigitalworker.com)  
**Scope:** **DigitalWorker Reviewer**, **DigitalWorker Agent**, related GitHub Apps, and optional Trello workflows.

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
- **Ephemeral Task Execution & Cleanup:** For repositories onboarded through GitHub Issues, you can choose a per-repository retention mode during onboarding: keep the local clone (default), delete the repository's local data after each successful task ("ZDR after success"), or delete it after every task outcome including failures ("ZDR strict"). Deletion removes the local clone, all worktrees, execution logs, uploaded files, and completed issue-task records and onboarding records for that repository, while preserving only the repository's DigitalWorker configuration files (`appsettings*.json`). The next task for that repository re-clones it automatically. Results and comments already posted to your GitHub repository are unaffected. Repositories without a selected mode, and Trello workflows, retain local checkouts for reuse and failure recovery until uninstallation or deletion under Section 4. DigitalWorker does not maintain a long-term archive of prompts or GitHub Issue payloads; transient job records and operational logs are deleted when no longer needed for active execution or troubleshooting (and within the 30-day window in Section 4).
- **No Sale or Ad Sharing:** We do **not** sell Personal Data or use Personal Data or repository content for third-party advertising.

---

## 3. Third-Party Subprocessors, Model Routing & Zero Data Retention (ZDR)

- **Upstream LLM Routing & Inference (ZDR Enabled):** Prompts, code diffs, and task context are transmitted through third-party AI model routing providers (such as OpenRouter) solely to generate reviews, plans, and code changes. DigitalWorker configures OpenRouter with **Zero Data Retention (ZDR)** enabled so requests route only to ZDR-eligible downstream inference endpoints—meaning OpenRouter and participating inference providers are configured not to retain prompts or outputs after processing or use them for model training (subject to operational request metadata and mandatory safety/legal screening under OpenRouter's and the applicable provider's published policies).
- **DigitalWorker Retention & Scoped ZDR:** On DigitalWorker's own infrastructure, temporary task records and operational data are retained and deleted as described in Sections 2 and 4. Repositories onboarded via GitHub Issues can additionally select a scoped zero-data-retention mode ("ZDR after success" or "ZDR strict") that deletes the local clone, worktrees, logs, uploaded files, and completed issue-task records and onboarding records for that repository after qualifying task outcomes, preserving only its DigitalWorker configuration files. This scoped mode is **not** contractual ZDR: content already posted to your GitHub repository, metadata in operator diagnostic logs, content held by GitHub, and upstream model-provider processing described above are unaffected. **Standard DigitalWorker plans do not include Zero Data Retention on DigitalWorker's own systems or custom contractual ZDR/DPA guarantees, which require a separate signed ZDR agreement.**
- **Platform Integrations & Hosting:** GitHub, Trello (if used), and payment processors process data under their own terms and privacy policies. DigitalWorker infrastructure is hosted in the **United States**; other subprocessors may process data in the United States or other countries where they operate, as described in their privacy terms.

---

## 4. Security, Retention & Deletion

- **Safeguards:** We use HTTPS/TLS in transit, signed webhook verification, scoped GitHub App installation tokens, isolated execution environments, and access controls reasonably designed to protect data against unauthorized access or disclosure.
- **Stopping Access:** Uninstall either GitHub App anytime via **GitHub Settings > Applications > Installed GitHub Apps > Uninstall** to stop all future repository access immediately.
- **Deletion of Customer and Personal Data (30 Days):** Temporary task data is deleted when no longer needed for active execution or troubleshooting. Upon Marketplace plan cancellation, GitHub App uninstallation, termination of the relationship, or a deletion request emailed to [info@agiledigitalworker.com](mailto:info@agiledigitalworker.com), Agile Design llc stops processing and deletes customer data and Personal Data received from GitHub that DigitalWorker stores within **30 days**. This excludes content already posted back into your own GitHub repositories, irreversibly anonymized operational/security records, and financial/legal records required by law.
- **Per-Repository Retention Modes:** Issue-onboarded repositories may select Keep, ZDR-after-success, or ZDR-strict during onboarding; the effective mode is stored in the repository's DigitalWorker configuration and can be changed by your operator. Queued or in-progress task records are kept so pending work can run or recover from interruptions, and the closing task's own queue record may remain until a later wipe or the 30-day cleanup above. After removal of a completed payload, an empty receipt containing only its delivery identifier prevents duplicate processing for 30 days. Expired receipts are removed on the next queue scan. If cleanup cannot be verified, DigitalWorker attempts to notify the operator and warn on the issue. An interruption marker blocks checkout reuse. If neither marker can be written, the entire job drain stops for operator recovery.
- **GDPR / UK GDPR / CCPA:** Residents of the EEA, UK, Switzerland, and California may email [info@agiledigitalworker.com](mailto:info@agiledigitalworker.com) to request access, correction, or deletion of Personal Data. Cross-border transfers rely on appropriate contractual safeguards.

---

## 5. Contact & Updates

Questions or privacy requests: [info@agiledigitalworker.com](mailto:info@agiledigitalworker.com) · [Support](/support/) · [Terms of Service & EULA](/terms/)
