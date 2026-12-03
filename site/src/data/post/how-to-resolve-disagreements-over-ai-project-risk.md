---
title: How to resolve disagreements over AI project risk
description: See how to resolve disagreements over AI project risk using shared evidence, clear authority and a written decision.
publishDate: 2026-12-01
updatedDate: 2026-12-01
shortAnswer: Resolve disagreements over AI project risk by describing the disputed harm, comparing evidence and naming who can make the decision. Give each option an owner and a practical condition for proceeding. Record dissent as well as the decision, then revisit it when the evidence or the proposed use changes.
fullAnswer: Resolve disagreements over AI project risk by putting the disputed harm, evidence and decision authority in one shared record. Ask each party what could go wrong, who would be affected and what evidence would change their view. Compare the proposed controls against the actual use, including what happens when a control fails. Then give the decision to a person with authority over the risk and the resources to manage it. That person can approve a bounded use, request more evidence, change the design or stop the project. Record the reasons and any unresolved objections so the team can revisit them when conditions change. A project sponsor should not treat silence as consent, and a reviewer should explain what would make the proposal acceptable. The aim is a decision that people can carry out and check, even when they still disagree.
keyTakeaways:
  - Name the harm and the decision before debating a risk rating.
  - Give the risk decision to someone with authority and resources to act.
  - Record unresolved objections alongside the chosen option and its conditions.
  - Set a review trigger before the project proceeds.
faq:
  - q: Who has the final say when a project sponsor and risk reviewer disagree?
    a: The person named in the organisation's decision process should decide, provided they have authority over the affected risk. If that authority is unclear or the proposed use exceeds it, send the decision to the appropriate senior owner. Keep the reviewer's objection with the decision.
  - q: Can an AI project proceed while a risk disagreement remains open?
    a: It can proceed only within the limits the authorised decision-maker has accepted. A narrow test may be suitable if its data, users and stop conditions are clear. If the team cannot keep the test within those limits, wait or change the design.
  - q: What if there is not enough evidence to settle the risk?
    a: Record what is unknown and agree on the smallest safe test that could inform the decision. Name who will run it, what result would change the decision and what happens if the evidence remains inconclusive.
category: operating-model
tags:
  - ai-governance
  - production-readiness
sources:
  - title: AI Risk Management Framework
    url: https://www.nist.gov/itl/ai-risk-management-framework
    publisher: National Institute of Standards and Technology
    retrieved: '2026-12-01'
  - title: OECD AI Principles
    url: https://oecd.ai/en/ai-principles
    publisher: OECD
    retrieved: '2026-12-01'
  - title: Guidance on AI and data protection
    url: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/
    publisher: Information Commissioner's Office
    retrieved: '2026-12-01'
author: dmitri
relatedResources:
  - ai-governance-starter-kit
---

## What should the team settle before debating the risk?

A team deciding how to resolve disagreements over AI project risk needs a shared record and clear decision authority. Start by naming the decision at hand. A request to test a draft tool with staff is different from a request to let it act on customer accounts. If people are discussing different uses, their ratings will tell them little about the same risk.

Write down the proposed users, data, output and actions. Include the point at which a person can intervene and what happens when the tool fails. Ask the sponsor to explain the value of proceeding, and ask each reviewer to name the harm they are concerned about. Use a concrete scenario rather than a label such as high risk.

For example, a reviewer might fear that a support tool will send an inaccurate refund promise. The sponsor might expect staff to check every draft before it reaches a customer. The disagreement may turn on whether that check is designed and staffed well enough to work. The team's next task is to test that claim, rather than argue over a colour on a scorecard.

## How do you make the disagreement specific?

Ask each person to finish the same sentence: I would be concerned if this system could cause a particular harm to a particular group under these conditions. Then ask what they believe makes that outcome more or less likely. Keep the answers distinct from the remedies people prefer.

A security reviewer may focus on where customer records go. An operations lead may focus on incorrect actions that staff cannot reverse. A sponsor may be weighing the delay to a service team. Those concerns can all belong in the record, even if only one is blocking the current request.

Use the existing [risk ranking process](/blog/how-to-rank-ai-use-cases-by-risk) to place the proposal alongside other work. Do not let the rank stand in for the underlying argument. If people assign different ratings, ask which assumption explains the gap. They may disagree about the use of live data, the reach of an error or the speed of detecting it.

Write each disputed assumption where everyone can see it. A useful statement can be tested or changed, such as whether staff review a draft before it goes out. A vague concern about the tool being unsafe gives the team no clear next step.

## What evidence can settle the dispute?

Choose evidence that speaks to the disputed assumption, not just evidence that is easy to collect. For a draft review, inspect sample outputs and observe the review process. For a data concern, trace the data sent to the tool and check the relevant contract terms. Ask whether the evidence reflects the proposed users and tasks.

Agree on the test before looking at the result. Describe the cases to include, who will judge them and what outcome would change the decision. Include difficult cases, such as an incomplete customer record or a request outside the tool's intended scope. The [evaluation guide](/glossary/evals) can help the team discuss how to test outputs.

Evidence can narrow a disagreement without removing it. A successful test may show that a reviewer can spot errors in the sample, while leaving open whether that review will work during a busy shift. Record both the result and its limits. If the test uses sample data, avoid treating it as proof about live use.

For a broader approach to risk work, consult the [risk management framework](https://www.nist.gov/itl/ai-risk-management-framework). Its context is useful when deciding which questions the project record should cover. The team still has to choose evidence that fits its own proposed use.

## What options should the decision-maker compare?

Put plausible options beside each other, including the option to wait. Describe the remaining concern, the person responsible and the condition that would stop or widen the use. A narrow test is useful only if the team can enforce its boundaries.

| Option              | Condition to make it credible                              | Decision to revisit                      |
| ------------------- | ---------------------------------------------------------- | ---------------------------------------- |
| Proceed as proposed | The owner can carry out and check the agreed controls.     | A material change to the use or evidence |
| Run a limited test  | Users, data and actions stay within the approved scope.    | Test results and any breach of scope     |
| Change the design   | The change addresses the disputed harm and can be checked. | Evidence about the revised workflow      |
| Wait or stop        | The reason and the path to reconsideration are recorded.   | New evidence or a changed proposal       |

Compare the cost of each option with the harm it leaves open. A limit on access may reduce exposure but make a test less representative. A manual check may catch errors but add work for a team that has not agreed to take it on. Name those trade-offs so the decision does not hide them.

If the proposed control depends on another team, ask that team whether it can deliver. A promise from the project sponsor is not evidence that reviewers have time, access or authority to intervene. Settle that point before approval.

## Who should make the final call?

Find the person who can accept the remaining risk and direct the work needed to manage it. That person needs authority over the affected service or business outcome, not just ownership of the project budget. The reviewer supplies a judgement and evidence. The sponsor explains the case for the project and carries out the agreed conditions.

Check the organisation's existing approval rules before naming a decision-maker. Some decisions may need another owner because they affect data, security or a customer-facing process. If authority is split, ask the relevant owners to agree on their parts of the decision. If they cannot agree, send the issue to the person or group with authority over the conflict.

The [operating model guide](/blog/how-to-choose-an-ai-operating-model-for-a-mid-size-company) can help locate that authority. For a decision that needs a wider forum, use the [steering committee guide](/blog/how-to-set-up-an-ai-steering-committee). A committee can hear competing views, but the record should still name who is accountable for the outcome.

Do not ask a reviewer to approve a use merely because the sponsor has a deadline. Equally, a reviewer who recommends stopping should say what evidence or design change could support another decision, if one exists.

## How should you record dissent and approval?

Keep the record close to the project, where the owner and reviewers can find it. Link it from the [AI register](/glossary/ai-register) rather than relying on a meeting invite or a private message. The record should let a person who missed the discussion understand what was decided and why.

Include the proposed use and its boundaries, the disputed harms, the evidence considered and the options rejected. Name the decision-maker, the people who raised concerns and the owner of each condition. State whether the decision allows a test, a wider release, a design change or no further use. Give the review trigger and the place where supporting evidence is kept.

Capture an objection in the reviewer's own terms. For example, record that the reviewer considers the check too dependent on staff availability, rather than writing only that the reviewer was uncomfortable. Ask the reviewer to confirm that the note represents their position. Agreement with the wording is different from agreement with the decision.

See the [risk sign-off answer](/faq/how-does-ai-risk-get-recorded-and-who-signs-it-off) for the site's approach to recording and ownership. A written decision helps the team follow through, but it does not make an unfunded control work.

## How can a team test a compromise safely?

Suppose the sponsor wants a tool to draft replies to customer refund requests. The service lead supports the trial, but a reviewer worries that an incorrect promise could reach a customer. The team agrees to test drafts with a small group of staff. The tool cannot send a message or change an account during the test.

The service lead supplies examples that include incomplete records and unusual requests. Staff review each draft and note errors that could alter the reply. The reviewer checks whether the sample covers the concern and whether the review can be observed. The sponsor arranges staff time before the test starts.

The decision-maker sets a condition: the trial stops if a draft can reach a customer without the agreed review. The team also records what it will do if staff cannot keep up with the checks. Results may support a revised proposal, but they do not by themselves approve automatic sending.

For another view of responsible use, the [AI principles](https://oecd.ai/en/ai-principles) offer questions about people affected by a system. Apply those questions to the actual workflow and the people who would handle a failed draft. The [customer support review guide](/blog/how-to-review-ai-generated-customer-support-replies) provides a related route into the review design.

## When should the disagreement be reopened?

Set a trigger that someone can observe, and give that person a way to pause the use. A change in users, data, output or permitted actions can make the earlier decision a poor fit. A missed review, a control failure or evidence of harm should also prompt the owner to check whether the agreed conditions still hold.

The owner should bring the original objection and decision back to the discussion. Compare what the team expected with what happened, then decide whether to continue, narrow the use, change the control or stop. If the original decision-maker no longer owns the service, assign the review to the current owner rather than letting the record go stale.

For data questions, the [guidance on AI and data protection](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/) can inform the review. It cannot settle which person in the project has agreed to act. Record that assignment alongside the trigger.

Before the next release, ask the control owner to show how the agreed check works in the real workflow. If the evidence is missing or the owner cannot carry it out, send the decision back to the person who accepted the risk.
