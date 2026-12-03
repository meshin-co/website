---
title: How to collect and act on employee feedback about AI tools
description: Learn how to collect and act on employee feedback about AI tools, protect sensitive reports, and make decisions staff can see.
publishDate: 2026-12-03
updatedDate: 2026-12-03
shortAnswer: Collect employee feedback about AI tools through a short survey, interviews, and a clear route for urgent reports. Ask about real tasks, errors, access, and workarounds. Give each finding an owner, decide what happens next, and tell staff what changed or why a request could not proceed.
fullAnswer: Employee feedback about AI tools works when staff can describe their work and see what happens to their reports. Start by naming the tools and tasks you want to review. Offer a short survey for broad input and conversations for details that a form may miss. Provide a separate route for urgent security or customer issues. Tell staff who can read each response, whether they can report without a name, and how long you plan to keep the information. Ask for examples without requesting customer records, passwords, or full prompts. Sort the findings by impact and urgency, then give each issue an owner and a decision date. Test proposed changes with the people doing the work before making them routine. Share a plain account of decisions, including requests you declined and the reasons. Feedback is useful only when someone can act on it and staff can see the result.
keyTakeaways:
  - Ask about specific tasks and workarounds, not just satisfaction with a tool.
  - Set clear access and retention rules before collecting responses.
  - Route urgent reports separately and assign an owner to each finding.
  - Tell employees what changed and explain decisions that remain open or were declined.
faq:
  - q: Should employee feedback about AI tools be anonymous?
    a: Offer an anonymous route when people may hesitate to attach their names. Explain its limits, including whether details in a report could identify someone. Also offer a named route for staff who want a direct reply.
  - q: What should we do if employees report an unapproved AI tool?
    a: Ask what work the tool helps them complete and whether sensitive information was entered. Route any immediate risk to the right owner. Review the work need and access options before deciding whether to approve, replace, or stop its use.
  - q: How can we tell whether a feedback change worked?
    a: Agree on the task and result before making the change. Ask affected staff to try the revised process, then compare their reports with suitable usage or quality evidence. Check for new workarounds and side effects.
category: operating-model
tags:
  - ai-pilots
  - ai-governance
sources:
  - title: Consulting employees
    url: https://www.hse.gov.uk/involvement/consult.htm
    publisher: Health and Safety Executive
    retrieved: '2026-12-03'
  - title: Consulting employees and their representatives
    url: https://www.acas.org.uk/consulting-employees-and-their-representatives
    publisher: Acas
    retrieved: '2026-12-03'
  - title: AI Risk Management Framework
    url: https://www.nist.gov/itl/ai-risk-management-framework
    publisher: National Institute of Standards and Technology
    retrieved: '2026-12-03'
author: dmitri
relatedResources:
  - adoption-telemetry-dashboard-template
---

## Where should we start collecting feedback about AI tools?

Knowing how to collect and act on employee feedback about AI tools starts with choosing a work area and a named owner. Pick an area where staff already use a tool, or where a trial is planned. Name the tool, the tasks in scope, and the person who can make or request changes. A narrow starting point helps people give examples that the team can investigate.

Include people who use the tool often, people who tried it and stopped, and people affected by its output. A reviewer who fixes drafts may see a different problem from the person who creates them. Invite managers too, but do not make them the only source of feedback.

Offer a survey, a way to speak privately, and an open channel for later comments. Shift workers and staff away from desks may need a different route. Ask employee representatives how best to reach their colleagues and build time for feedback into the working day.

The [worker involvement guidance](https://www.hse.gov.uk/involvement/consult.htm) offers a useful starting point for planning conversations with staff. Agree in advance on who will review the results and when employees can expect a response. If no one has authority to act, secure a decision maker before asking for input.

## What should we ask employees about their work?

Ask staff to describe the task before asking whether they like the tool. A useful answer identifies where the tool fits, what the person checks, and what happens when the output is wrong. It can also show where a tool adds review work rather than removing it.

Keep the questions open enough for unexpected problems, but specific enough to support a decision. For example:

- Which task did you try to complete, and what did you use the tool for?
- What worked well, and where did you have to correct or repeat the work?
- Was access, guidance, or training missing when you needed it?
- Did you avoid the tool or use another method? What led to that choice?
- What change would make the task safer or easier to complete?

Ask people to describe examples without pasting real customer details, confidential records, passwords, or complete prompts. Give them a safe way to share evidence later if an investigator needs it. A survey response that contains an error message may be useful, but the message can also expose information the review team does not need.

## How can staff report concerns without fear?

Before collecting responses, explain who can read them and who will decide what to share. State whether names are optional, how long the raw responses will be kept, and where staff can ask questions about handling. Check that those promises match the form settings and the team's actual access.

An unnamed form can still contain clues about the author. A job title, unusual task, or quoted exchange may identify someone even when the name field is blank. Tell staff about that limit and remove identifying details from summaries where possible. Do not promise anonymity if the system records identity or the reviewer can infer it.

Give people a named option if they want a reply or expect follow-up questions. Make private conversations available outside the reporting line when staff may be uncomfortable speaking to their manager. Use the organisation's existing confidential channels where appropriate, rather than asking people to trust a new mailbox without explanation.

Avoid using feedback as a shortcut to individual performance review. If a report suggests a policy or safety issue, explain how it will be handled and who needs to see it. The [guidance on consulting employees](https://www.acas.org.uk/consulting-employees-and-their-representatives) can help shape the conversation and the response.

## Where should urgent reports go?

A feedback form is a poor waiting room for an exposed secret, a harmful customer response, or a tool that is taking an action it should not take. Put the existing incident contact beside the feedback link. Tell staff what to report, how to reach someone, and what to do if the issue is still happening.

The person receiving an urgent report should capture the affected tool, the observed problem, and a safe way to contact the reporter. They should avoid asking staff to reproduce a risky action or send sensitive data through a general survey. If needed, the incident owner can arrange a protected route for evidence.

Keep the feedback and incident records linked without copying the full report into both places. Restrict access to the detail, and record the issue in a way that lets the feedback owner follow its status. For roles and escalation paths, use the existing [incident ownership guidance](/blog/how-to-assign-roles-and-escalation-paths-for-ai-incidents).

Not every complaint needs an incident response. Slow access, unclear instructions, and unwanted review work may belong in a normal improvement queue. The intake owner should still acknowledge them and explain the next step.

## How do we turn responses into a decision queue?

Read the responses for the task and the effect on work, not just for the tool name. Group reports that describe the same underlying problem, while keeping enough detail to distinguish different causes. A request for better training and a request to fix tool access may sound alike but need different owners.

Give each finding a short record with an impact, a next action, an owner, and a date for review. Include links to restricted evidence rather than copying personal or sensitive material into the queue. Record uncertainty where the team has only a suggestion and has not yet checked the cause.

| Finding                                                        | Next action                                         | Owner and evidence                                      |
| -------------------------------------------------------------- | --------------------------------------------------- | ------------------------------------------------------- |
| Staff recheck every draft because citations are hard to verify | Test a draft format that makes source checks easier | Tool owner asks reviewers to try it on suitable work    |
| A team uses another tool because approved access is slow       | Check the access process and the work need          | Access owner reviews the request path and reports back  |
| A response may have exposed customer information               | Move the report to the incident channel             | Incident owner handles evidence under restricted access |

Decide whether each item needs a fix, a test, a policy decision, or no further action. Record the reason if the team cannot act, and name who can revisit the decision. The [tool ownership guide](/blog/how-to-assign-an-owner-to-each-ai-tool) can help when nobody knows who should take the work.

## How should we handle reports of unapproved tools?

Start with the job the person is trying to do. Ask what the approved route lacks, whether access was delayed, and what information entered the other tool. A useful response can address both the immediate risk and the gap that led to the workaround.

If the report suggests exposure of sensitive information, send it to the incident owner without waiting for the next feedback review. Avoid asking for account credentials or copying submitted material into the survey record. The right team can decide what evidence is needed and how to preserve it safely.

For a work need without an urgent risk, compare the options with the people who raised it. The answer might be faster access, a change to an approved tool, or a review of the alternative. If the tool must stop, give staff a workable route for completing the task in the meantime.

Follow the organisation's existing rules for tool use and reporting. The [acceptable use policy article](/blog/ai-acceptable-use-policy-for-a-50-person-company) covers how to set expectations, while the [unapproved tools FAQ](/faq/what-do-we-do-about-tools-staff-are-already-using-without-approval) addresses the next decision.

## How do we test whether a change helped?

Choose a task and agree on the problem before changing the process. For a draft review issue, ask reviewers what they need to check and where the current output fails them. Then try a revised format with a small group doing suitable work.

Ask the group what changed in their review, what still needs correction, and whether the new format created extra steps. Include people who raised the concern when they want to take part. Do not treat a positive comment from a manager as a substitute for testing the work itself.

Use usage records alongside feedback when they can answer a specific question. A rise in use may show that access improved, but it cannot by itself show that output is correct or that staff trust the tool. The [adoption dashboard template](/resources/adoption-telemetry-dashboard-template) can help organise that evidence without replacing direct conversations.

Set a review date and decide who can stop or revise the change if it causes harm. The [risk management framework resources](https://www.nist.gov/itl/ai-risk-management-framework) can inform how a team records and reviews risks. Keep the test result with the decision so a later owner can see why the team proceeded.

## What should we tell employees after the review?

Share a brief update through the channels used to request feedback. Describe the themes, the decisions made, and the person or team responsible for open work. Use examples only after removing details that could expose a reporter or a customer.

Be clear when a request is declined or delayed. Staff may accept a constraint more readily when they can see whether the issue was understood and what alternatives were considered. If the team needs more evidence, say what it will seek and when it expects to decide.

Where staff gave their names and asked for a reply, follow up directly when practical. Check whether the summary captures their concern and whether the change works in their setting. Do not imply that every suggestion will become a project or that a grouped theme represents everyone.

Keep the channel open after the update, and give the queue a named owner. When a tool, workflow, or review method changes, ask affected staff what they now need and record any new issue against the relevant decision.
