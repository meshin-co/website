---
title: What AI controls should boards ask internal audit to test?
description: A board-ready set of AI control tests, evidence requests and follow-up questions for internal audit.
publishDate: 2026-11-30
updatedDate: 2026-11-30
shortAnswer: Boards should ask internal audit to test whether AI systems have accountable owners, restricted access, sound data handling, output checks, change approval and incident response. Audit should trace each control from its stated rule to evidence that it worked in practice, then report gaps, consequences and responsible owners.
fullAnswer: Boards should ask internal audit to test AI controls that govern access, data handling and decisions affecting people. The work should cover system ownership, changes, supplier oversight and the ability to stop or recover a workflow. Start with a risk-based selection of live uses rather than a review of policy documents alone. For each use, ask audit to identify the control owner, inspect evidence and test a sample against the rule. A signed policy may show intent, but logs and decision records show what happened. The board should receive the scope, limits, findings and management's plan to fix gaps. It should also ask audit to check whether fixes work before closing them. Where audit lacks technical skills or access, the report should say so. That limit matters because the board needs to know where further work may be needed.
keyTakeaways:
  - Ask audit to trace controls from written rules to evidence of operation.
  - Select live AI uses by potential harm and include a check for missing systems.
  - Require named owners, due dates and independent checks for material findings.
  - Treat missing records or denied access as limits on the assurance audit can give.
faq:
  - q: Should internal audit test every AI tool?
    a: Audit can select tools by risk, but it should first test how management finds and records them. The board should see what was excluded and why, especially where a tool can affect customers, sensitive data or business operations.
  - q: What should the board receive after an AI control review?
    a: Ask for the scope, testing period, evidence limits, findings and potential impact. The report should name the management owner and due date for each fix, and state when audit will check whether the fix works.
  - q: Can internal audit rely on a vendor's assurance report?
    a: A vendor report can support part of the review if its scope, period and exceptions fit the service in use. Audit still needs to test the controls the company operates, such as access, data settings and response to vendor changes.
category: executive
tags:
  - ai-governance
  - security-review
  - ai-register
sources:
  - title: Artificial Intelligence Risk Management Framework (AI RMF 1.0)
    url: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf
    publisher: National Institute of Standards and Technology
    retrieved: '2026-11-30'
  - title: NIST Privacy Framework
    url: https://www.nist.gov/privacy-framework
    publisher: National Institute of Standards and Technology
    retrieved: '2026-11-30'
  - title: Security and Privacy Controls for Information Systems and Organizations
    url: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
    publisher: National Institute of Standards and Technology
    retrieved: '2026-11-30'
author: dmitri
relatedResources:
  - ai-governance-starter-kit
---

## Where should audit start?

Boards should ask internal audit to test AI controls against live uses and their actual risks. The audit plan should cover systems that affect customers, handle sensitive data or can take business actions. It should also cover staff tools that may send data outside the company. A risk-based plan makes room for high-impact systems and tools management has missed.

Ask management for its [AI system register](/glossary/ai-register), then ask audit to test its completeness. Audit can compare the register with purchasing records, access lists and approved software records. It can also ask teams about tools used outside the central buying process. The aim is to find omissions, not to assume management's list is complete.

The audit team should record why it chose each system and which uses it left out. A drafting tool has a different risk profile from one that can approve payments. The board should see the period, business units and limits on access to evidence. The [risk management framework](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) offers a source for framing the review around context, risk and ongoing management.

## What evidence should the board expect?

For each control, ask audit to state the rule, the owner and the evidence tested. A rule might require a manager to approve access before a user handles sensitive data. Audit should select access grants from the review period and compare them with dated approvals. It should investigate grants with no approval and ask whether the rule covers all access paths.

The table connects each board question to a test and an evidence request. These records are starting points, not proof that a control worked on their own.

| Control area  | Test to request                                   | Evidence to inspect                          |
| ------------- | ------------------------------------------------- | -------------------------------------------- |
| Ownership     | Trace a live use to an accountable owner          | Register entry and owner acceptance          |
| Access        | Compare granted rights with approval and job need | Access list, requests and review records     |
| Data handling | Trace permitted data into actual settings and use | Data rules, configuration and sample records |
| Output review | Check that staff can reject or correct a result   | Review records and a traced decision         |
| Change        | Match a live change to testing and approval       | Release record, test results and sign-off    |
| Incidents     | Trace an event through response and closure       | Alert, decision log and follow-up record     |

Ask audit how it selected records and whether they cover the entire review period. A small sample can expose a failure, but a clean sample does not prove every transaction was sound. Missing logs should not be replaced by a verbal assurance without supporting evidence. Audit should describe the gap and its effect on the conclusion.

## Are owners and access controls working?

Trace a system selected from the register to a person who accepts responsibility. Ask audit to inspect the owner's remit and check who decides when that person is absent. The test should distinguish a named contact from someone able to approve changes, address risks and fund fixes. Where duties span teams, audit should trace the handoff rather than assume each team owns it.

Next, compare actual user and service access with the approved access list. Audit should inspect joiner, role change and departure cases, including accounts used by automated workflows. For sampled exceptions, it should check who approved them and whether they expired as intended. Review records should show that the person checking access could challenge the list.

A practical test follows a removed user or retired service account to the live system. If access remains, audit should identify affected systems and when management learned of the gap. The board can use the [access review process](/blog/how-to-run-a-quarterly-ai-tool-access-review) to frame its evidence request. Audit should report any access it could not inspect, including access held by a supplier.

## Are data and outputs checked in practice?

Ask audit to trace a data rule from approval through a selected tool's settings. The test should cover what staff may submit, where records are kept and who can see them. Audit can compare the rule with actual uses and inspect approval of any exceptions. It should protect sensitive records during testing and report findings without exposing the underlying data.

For an external tool, audit should compare agreed data terms with the service settings. It should ask who checks those settings and how the company learns of changes. A contract clause alone cannot show that a workspace was configured as intended.

Where the supplier controls the evidence, audit should state what it could and could not verify. The [privacy framework](https://www.nist.gov/privacy-framework) offers a source for questions about data processing and privacy risk.

Output checks need the same care as checks on access and data handling. Select a workflow where an AI result affects a customer or an operational decision. Then trace a sample to the final action taken by the business. Ask whether the reviewer had enough context, time and authority to reject the result.

Inspect corrected cases as well as accepted ones, and check whether recurring errors reached the system owner. The process for [customer support replies](/blog/how-to-review-ai-generated-customer-support-replies) provides a concrete setting for this test.

## Can the company control changes and suppliers?

A change to a model, prompt, data source or connected tool can alter a workflow's behavior. Ask audit to trace live changes to requests, test results and approvals. The team should compare what was approved with what was actually released. It should also inspect a failed test and determine whether someone resolved it before release.

The board should ask what happens when an urgent change bypasses the usual path. Audit can inspect emergency records for a reason, an accountable approver and a later review. It should test whether the team can restore a prior version or stop the workflow. Evidence from a rehearsal is useful, but audit should distinguish it from recovery during an actual event.

Supplier changes deserve attention because the company may not control when they happen. Ask audit to inspect notices, the company's impact review and decisions to accept or delay changes. A supplier assurance report may cover only part of the service or a different period.

Audit should map the report's scope and exceptions to the company's use. It should then test the controls that remain with the company. The [security and privacy control catalog](https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final) provides a source for reviewing access, change and supplier controls.

## Can staff detect and contain an incident?

Ask audit to follow an incident, alert or exercise from detection through closure. The record should show who received the signal, assessed its impact and could stop the workflow. Audit should compare the response with the escalation path and inspect any missed handoffs. If no incident occurred in the period, it can review a test exercise instead, while making that limit clear.

Containment needs a practical test that staff can carry out without causing harm. Ask the owner to demonstrate how to suspend access or pause an automated action. Audit should check who has that authority and whether staff can reach them outside normal working hours. The test should use a safe setting when a live interruption would create its own risk.

The board should also ask how affected people are informed and errors corrected. Audit can trace complaints or reversals to see whether the company found related cases. It should inspect evidence that the cause was addressed, not just that the immediate alert was closed. The [incident tabletop exercise](/blog/how-should-boards-run-an-ai-incident-tabletop-exercise) offers a way to examine board and management handoffs before a live event.

## How should audit report gaps and follow up?

A useful finding states what audit expected, what it found and why the difference matters. Ask for the affected system, the period, the evidence and the likely consequence if the gap persists. Management should name an owner and propose a fix with a due date. Audit should say whether the issue is isolated, repeated or impossible to size because records are missing.

The board should challenge plans that replace a failed control with another policy alone. If access approvals were missing, a fix might change the process and remove unsupported access. Audit can then inspect new requests and confirm that the changed path works. A management statement that the work is complete should start the retest, not close the finding by itself.

Where a fix will take time, ask management to describe any temporary control and who checks it. The board should decide how overdue or high-impact gaps reach the right committee. The [AI risk report](/blog/what-should-a-board-request-in-a-quarterly-ai-risk-report) can carry open findings alongside management's response. Ask audit to return with the retest result and any remaining limits on assurance.
