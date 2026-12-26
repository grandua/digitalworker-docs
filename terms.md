---
permalink: /terms/
redirect_from: /terms.html
title: "Terms of Service & EULA — DigitalWorker"
description: "End User License Agreement and Terms of Service governing DigitalWorker Reviewer and DigitalWorker Agent by Agile Design LLC."
---

# Terms of Service & End User License Agreement (EULA)

**Effective Date:** December 18, 2026  
**Provider:** Agile Design llc ("Agile Design", "we", "us") — New York, NY, USA  
**Contact:** [info@agiledigitalworker.com](mailto:info@agiledigitalworker.com)

This End User License Agreement and Terms of Service (together, the "Agreement") governs your access to and use of **DigitalWorker Reviewer**, **DigitalWorker Agent**, related GitHub Apps, optional Trello workflows, and documentation (collectively, the "Service"). By installing or using the Service, you ("Customer" or "you") agree to this Agreement.

> **Standalone Tools Notice:** Command-line tools distributed separately — currently **Encapsulate CLI** (`DigitalWorker.EncapsulateCLI`) — are not the Service. They are licensed under the Agile Design LLC Source-Available License (see the [LICENSE](https://github.com/grandua/Digital-Worker-Demo/blob/main/LICENSE) in the official repository), run entirely on your machine with no telemetry or data collection, and are not governed by this Agreement.

> **GitHub Marketplace Notice:** This Agreement is solely between you and Agile Design llc. GitHub, Inc. is not a party to this Agreement, is not responsible for the Service, and has no liability or support obligation under this Agreement.

---

## 1. License Grant & Scope

Subject to your compliance with this Agreement (and GitHub's Terms of Service and Acceptable Use Policies), Agile Design llc grants you a non-exclusive, non-transferable, revocable right to install and use the Service on repositories you own or are authorized to manage:

- **DigitalWorker Reviewer:** Read-only pull-request analysis and review comments. Does not modify files or push commits.
- **DigitalWorker Agent:** Automated software engineering tasks delivered via isolated branches and pull requests for your review and merge decision.

---

## 2. Generative AI Notice, Limitations & Responsibility

- **AI Output & Routing:** The Service uses generative artificial intelligence routed through third-party model routing providers (such as OpenRouter) configured with Zero Data Retention (ZDR) enabled for downstream inference endpoints, as described in our [Privacy Policy](/privacy/).
- **Repository Data Retention & Task-Level Zero Data Retention (ZDR):** For repositories connected via GitHub Issues, you may choose during setup whether DigitalWorker keeps the local repository checkout (default), deletes local repository data after each successful task ("ZDR after success"), or deletes it after every task outcome ("ZDR strict"). When you select a ZDR mode ("ZDR after success" or "ZDR strict"), Agile Design llc is contractually obligated to enforce that mode automatically on DigitalWorker's systems as described in our [Privacy Policy](/privacy/)—deleting local repository clones, worktrees, task logs, uploaded files, and prior completed issue task/onboarding records after qualifying task outcomes (and pausing workspace reuse with an issue warning if automated cleanup cannot be verified), while keeping only your repository's DigitalWorker configuration, active/queued task state needed for reliability, minimal deduplication IDs (without issue content), and metadata-only operational logs.
- **Human Review Required:** AI outputs, automated checks, and pull requests are assistive tools only and may contain errors, security issues, or incomplete logic. **You are solely responsible for reviewing, testing, approving, and merging any pull request or acting on any review comment.**
- **Feedback:** Report errors, bugs, or improper outputs to [info@agiledigitalworker.com](mailto:info@agiledigitalworker.com) or via [GitHub Issues](https://github.com/grandua/Digital-Worker-Demo/issues). To report AI-generated content or app behavior **to GitHub**, use **Report content → Report abuse to GitHub Support** on the generated comment or pull request, or **Report abuse** in the DigitalWorker Marketplace listing sidebar.

---

## 3. Plans, Payments & Refunds

- **Free Plans:** Customers selecting a Free plan via GitHub Marketplace are not charged by Agile Design llc for use within that plan's published scope. Eligibility and fair-use limits apply as stated on the active listing.
- **Commercial / Paid Services:** Separate paid services, prepaid credits, or custom agreements (if applicable) are governed by the published terms or written statement of work. **All fees and prepaid credits are non-refundable except where required by applicable law or expressly agreed in writing.**

---

## 4. Intellectual Property & Acceptable Use

- **Your Content:** You retain all rights in your repositories, issues, and pull requests. You grant Agile Design llc only the limited license needed to process them to provide the Service.
- **Our IP:** Agile Design llc retains all right, title, and interest in DigitalWorker, its instruction sets, prompts, checklists, and documentation.
- **Prohibited Conduct:** You may not attempt to extract, enumerate, or reverse-engineer system prompts, instruction sets, or security controls; inject prompt-override or repository-poisoning payloads; or use the Service to violate law, abuse APIs, or generate malware or spam. We may suspend or block access for violations or abuse.

---

## 5. Privacy

Data collection and deletion are governed by our [Privacy Policy](/privacy/).

---

## 6. Termination

You may terminate at any time by uninstalling the GitHub App in your GitHub account or organization settings. Agile Design llc may suspend or terminate access for violation of this Agreement, abuse, quota limits, or as required by law.

---

## 7. Disclaimer of Warranties & Limitation of Liability

TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, THE SERVICE IS PROVIDED **"AS IS"** AND **"AS AVAILABLE"** WITHOUT WARRANTIES OF ANY KIND, EXPRESS, IMPLIED, OR STATUTORY (INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT).

TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, Agile Design llc SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, LOSS OF PROFITS, LOSS OF DATA, OR CODE OR PRODUCTION OUTAGES ARISING FROM YOUR USE OF THE SERVICE OR MERGE DECISIONS. IF ANY LIABILITY CANNOT BE EXCLUDED OR LIMITED UNDER APPLICABLE LAW, AGILE DESIGN LLC'S TOTAL AGGREGATE LIABILITY UNDER THIS AGREEMENT SHALL NOT EXCEED THE AMOUNTS ACTUALLY PAID BY YOU TO Agile Design llc FOR THE SERVICE IN THE THREE (3) MONTHS PRECEDING THE EVENT GIVING RISE TO THE CLAIM (`$0.00` FOR FREE PLANS), EXCEPT TO THE EXTENT APPLICABLE LAW REQUIRES A HIGHER MINIMUM.

---

## 8. Governing Law & Changes

This Agreement is governed by the laws of the **State of New York**, USA, without regard to conflict-of-laws principles. We may update this Agreement by posting a revised version at [https://agiledigitalworker.com/terms/](https://agiledigitalworker.com/terms/) with an updated Effective Date.

---

**Related:** [Privacy Policy](/privacy/) · [Support](/support/) · [User Guide](/user-guide/)
