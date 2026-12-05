---
title: How to handle exceptions to your AI usage policy
description: Learn how to handle exceptions to your AI usage policy, from the initial request through approval, monitoring and closure.
publishDate: 2026-12-05
updatedDate: 2026-12-05
shortAnswer: A process for how to handle exceptions to your AI usage policy starts with a documented, time-limited decision by an authorized owner. Describe the proposed use, the rule it would depart from, the risks and the safeguards. Record who approved it, set a review date, and stop the use when approval expires or conditions change.
fullAnswer: An AI usage policy exception needs a named decision-maker, a narrow scope and an end date. Start with the business task and the policy rule the requester cannot meet. Ask what data and tools are involved, then decide whether a safer route can meet the same need. The reviewer should document the remaining risks, any conditions on use and the person responsible for checking them. Approval should cover a specific use, not give a team open access to a tool. The requester also needs a clear answer when a request is denied or sent back for more detail. Keep the decision with the system record so it can be found during a review or incident. Before the end date, check whether the need remains and whether the safeguards worked. Renew the permission only after a fresh decision. If the exception no longer applies, remove access and close the record.
keyTakeaways:
  - Tie each exception to a specific rule, use and accountable decision-maker.
  - Set conditions that can be checked before work starts and while it continues.
  - Give every approval an end date and a path to closure.
  - Use recurring requests as evidence when reviewing the policy.
faq:
  - q: Can a manager approve an AI policy exception for their own team?
    a: A manager can make the business case and own the work. Approval should follow the authority set in the policy and include other reviewers when the request involves risks they own. The person requesting the exception should not approve their own request.
  - q: What happens when an AI policy exception expires?
    a: The authorized use should stop unless a reviewer grants a renewal. The owner should remove access that depended on the exception and record any remaining cleanup. A renewal needs a fresh review of the need, scope and safeguards.
  - q: Should an urgent AI policy exception skip review?
    a: Urgency can justify a faster route, but it should still have an authorized decision-maker, a narrow scope and a record. If the required reviewer cannot be reached, use a designated alternate or a permitted non-AI route.
category: governance
tags:
  - acceptable-use-policy
  - ai-governance
  - policy-enforcement
sources:
  - title: 'AI Risk Management Framework: Playbook'
    url: https://airc.nist.gov/airmf-resources/playbook/
    publisher: National Institute of Standards and Technology
    retrieved: '2026-12-05'
  - title: Privacy Framework
    url: https://www.nist.gov/privacy-framework
    publisher: National Institute of Standards and Technology
    retrieved: '2026-12-05'
  - title: AI Risk Management Framework
    url: https://www.nist.gov/itl/ai-risk-management-framework
    publisher: National Institute of Standards and Technology
    retrieved: '2026-12-05'
author: dmitri
relatedResources:
  - ai-governance-starter-kit
---

## What should an exception request contain?

Knowing how to handle exceptions to your AI usage policy begins with a clear request. Ask the requester to name the task, the tool and the policy rule that blocks the proposed use. The request should explain why the task matters and what would happen if the team used the approved route instead.

Ask for the intended users, the data they want to enter and the people affected by the output. A sample workflow can show where information enters, who checks the result and where it goes next. Request a data description rather than a copy of the data itself, so the intake process does not create another exposure.

The [AI acceptable use policy article](/blog/ai-acceptable-use-policy-for-a-50-person-company) can help a policy owner locate the rule at issue. Link the request to that rule and its current wording. If the requester cannot identify the rule, the policy owner should clarify it before treating the request as an exception.

Give staff a place to send requests and tell them who will respond. A request left in a private chat is hard to review or transfer. The requester should receive a decision or a clear request for missing information.

## When should a request be declined or redirected?

Start by asking whether the task can be done within existing rules. An approved tool, a smaller data set or a human-only workflow may meet the business need. If a permitted route works, direct the requester to it and record the reason for the choice.

Some requests should stop before detailed review. For example, the company may have no authority to waive a contract term or a legal duty. The reviewer should check with the relevant legal or contract owner rather than treating policy approval as permission to ignore either. A business deadline does not settle that question.

Other requests need more evidence before anyone can decide. A team may want to send customer records to a tool without knowing how the vendor handles them. Ask for the relevant terms and data flow before approving the use. The [vendor assessment questionnaire](/blog/ai-vendor-assessment-questionnaire-template) provides a starting point for those questions.

A denial should name the concern and offer a route to resubmit if conditions change. Avoid asking staff to work around the policy while a decision is pending. If no approved route exists, the business owner must decide whether to delay or change the task.

## How should reviewers assess the risk?

Follow the proposed information from its source to its final destination. Identify the data owner, the people who may see the output and any outside provider involved. Check whether the requested access fits the task and whether less sensitive material would suffice.

Next, consider what could go wrong in that specific workflow. A misplaced input might expose confidential material, while an unchecked output might be sent to a customer as fact. The reviewer should also consider whether the tool can take actions or only produce text. Each path calls for different checks.

Ask the requester how the team would spot an error and who could stop the work. A proposed human check is useful only if the reviewer has the time, access and authority to act. Record what that person will examine, not just that a person is involved.

The [risk management playbook](https://airc.nist.gov/airmf-resources/playbook/) offers practices for identifying and managing AI risks. The [privacy framework](https://www.nist.gov/privacy-framework) provides a separate resource for considering privacy risks. Use these as inputs to the review, then document the specific risks and proposed safeguards for the request.

## Who should approve the exception?

The policy owner should set the approval path before requests arrive. A business manager can explain the need and take responsibility for the work. That does not automatically make the manager the right person to accept security, privacy or contractual risks on behalf of their owners.

Route the request to the people who can judge the affected areas. The data owner can decide whether the proposed information may be used. Security can review access and technical safeguards. Legal or procurement can check terms when an outside provider is involved. The final approver should have authority to accept the remaining risk.

The table below shows a possible split of responsibilities. Adapt it to the authority already assigned inside the company.

| Decision       | Person to involve      | Evidence to record                                |
| -------------- | ---------------------- | ------------------------------------------------- |
| Business need  | Requesting manager     | Task, expected benefit and alternative considered |
| Data use       | Data owner             | Data scope and permitted handling                 |
| Tool access    | Security or tool owner | Access limits and removal method                  |
| Final decision | Authorized approver    | Decision, conditions and review date              |

If the requester is also the designated approver, send the decision to an independent authorized person. The [guide to assigning an AI tool owner](/blog/how-to-assign-an-owner-to-each-ai-tool) can help establish who maintains the tool after approval. Record any dissent as well as the final decision, particularly when the approver accepts a concern raised by a reviewer.

## What conditions should an approval include?

Write conditions so that the owner can check them without guessing. Name the approved tool and the group of users allowed to access it. Describe the task, the permitted data and the destination for outputs. A change to any of these may need a new review rather than an informal extension.

Set safeguards that fit the failure paths identified in the review. The team might remove personal details before submission, restrict access to a named group or require a person to check output before release. The approval should say who performs each check and where the evidence will be kept.

Agree on an end date and a review date before the work starts. The end date limits the permission. The earlier review gives the owner a chance to check whether the work and safeguards match the request. Choose dates that fit the task and the risk, rather than applying a fixed period to every case.

Include a stop condition for a data exposure, unexpected tool behavior or a missed safeguard. Tell users whom to contact and how to suspend access. If the team cannot put the required conditions in place, the approver should withhold permission until it can.

## Where should the decision be recorded?

Keep the request and decision in a location the policy owner can find. The record should include the rule, business purpose, tool, data scope, reviewers and final approver. Add the decision date, conditions, review date and end date. A denied request should also have a brief reason and a route for reconsideration.

Link the decision to the relevant entry in the [AI register](/glossary/ai-register). That link helps the tool owner find the exception when the tool changes or an incident occurs. It also gives the policy owner a way to see which uses depend on special permission.

Store only the detail needed to understand and check the decision. A record can name a data category without holding the underlying customer file. Limit access to sensitive requests, and follow the company's existing retention rules for the record and its supporting evidence.

Tell the requester where to find the final conditions. The tool owner needs the same conditions to set access and remove it later. If approval arrives by email, copy the decision into the shared record rather than relying on the message as the only evidence.

## How should the owner check an active exception?

The owner should check that the actual work still fits the approved scope. Ask whether the same users, tool, data and output destination remain in place. Compare the answer with access records and the evidence of required checks, rather than relying only on a general assurance.

Make it easy for staff to report a problem or a change in the task. A vendor change, a new data source or a move from internal drafts to customer-facing output may alter the risk. Pause the affected use while the right reviewers decide whether the existing permission still covers it.

Check the safeguards in practice. If approval requires a person to inspect outputs, look for evidence that the check happened and that the reviewer could stop release. If access is limited to a team, ask the tool owner to confirm who still has it. Record any missed condition and the action taken.

The [AI risk management framework](https://www.nist.gov/itl/ai-risk-management-framework) provides a broader basis for ongoing risk work. For the exception itself, keep the check focused on the conditions that made approval possible. An owner who cannot verify a condition should raise it with the approver.

## What happens at expiry or when requests repeat?

Before the end date, ask the business owner whether the task still needs the exception. If not, stop the special use and remove access granted for it. Check whether any outputs or data need further handling under the applicable company rules. Record who completed the cleanup and when.

If the need remains, submit the current workflow for review. The approver should see what changed, whether the conditions worked and whether an approved alternative is now available. A renewal should have its own decision and end date. Silence or a pending request should not extend the old approval.

Repeated requests can reveal a policy problem. Staff may be asking for the same departure because an approved tool cannot support a common task, or because the rule is unclear. Review the requests together and consult the people who own the affected risks. Keep individual permissions in force only for their approved scope while that review takes place.

If a policy change is justified, update the rule through the normal approval path and tell staff what changed. If it is not justified, explain the reason and point staff to a permitted route. Give the policy owner the open records to review before the next end date.
