---
title: How to arrange after-hours on-call coverage for AI systems
description: Learn how to arrange after-hours on-call coverage for AI systems with a staffed rota, useful alerts, and safe pause controls.
publishDate: 2026-12-04
updatedDate: 2026-12-04
shortAnswer: To arrange after-hours on-call coverage for AI systems, assign a primary responder, a backup, and clear authority to pause unsafe work. Set response targets for each service, route urgent alerts to the right people, and test the handoff. Systems without safe coverage should have a restricted after-hours mode.
fullAnswer: Knowing how to arrange after-hours on-call coverage for AI systems starts with a named responder, a reachable backup, and a plan for safe containment. Start with the services that can harm customers, expose data, or take actions while staff are away. Agree on when someone must respond and what happens if they cannot. Give the responder access to service health, recent changes, and a tested way to pause work. Keep alerts tied to a decision someone can make, rather than sending every model warning to a phone. The rota should also name the people who can approve a restart, contact customers, or handle a security concern. Vendor support may help, but an internal person still needs to own the next step. For a service that cannot support a workable rota, limit its hours or route work to a safe fallback until coverage is ready.
keyTakeaways:
  - Set coverage according to the harm and work an AI service can cause after hours.
  - Give each shift a primary responder, a backup, and a tested contact path.
  - Page for conditions that need timely action, and give responders authority to contain them.
  - Test the rota and handoff before relying on them during an incident.
faq:
  - q: Does every AI tool need an overnight on-call rota?
    a: No. A tool that can safely stop until staff return may need a clear shutdown plan rather than overnight staffing. Check for queued work, outside access, and actions that might continue while the tool is unattended.
  - q: Can a vendor provide all after-hours coverage?
    a: A vendor can cover parts of the service if the contract provides that support. Your team still needs someone to assess business impact, decide on a fallback, and contact affected people when needed.
  - q: Who should be allowed to pause an AI agent?
    a: The person responding to an urgent alert should have a documented way to stop unsafe work. The service owner should approve the scope of that authority and name who can authorize a restart.
category: operating-model
tags:
  - production-readiness
  - ai-governance
sources:
  - title: Being On-Call
    url: https://sre.google/sre-book/being-on-call/
    publisher: Google
    retrieved: '2026-12-04'
  - title: Monitoring Distributed Systems
    url: https://sre.google/sre-book/monitoring-distributed-systems/
    publisher: Google
    retrieved: '2026-12-04'
  - title: Managing Incidents
    url: https://sre.google/sre-book/managing-incidents/
    publisher: Google
    retrieved: '2026-12-04'
author: dmitri
relatedResources:
  - handover-playbook
---

## Which AI services need after-hours coverage?

Coverage should match the work each service can do while its usual team is away. List the services, their users, their outside dependencies, and any actions they can take without a fresh approval. Include queued work that might continue after staff leave.

Then ask what could go wrong before the next staffed period. A support drafting tool may be able to wait. An agent that can change customer records may need a reachable responder and a way to halt writes. The choice rests on the service's actual permissions and fallback, not its label.

Use the [AI system register](/glossary/ai-register) to find the owner and record the coverage decision. For each service, note its covered hours, the harm that triggers a page, and the person who accepts any gap. If no one can cover a period, say what happens to new and queued work during that period.

Do not assume that closing a user interface stops background tasks. Ask the service team to show which processes remain active and how each one stops. Record exceptions where a service must remain available despite a coverage gap.

## Who should be on the rota?

Name a primary responder for each covered period and a backup who can take over. Record contact methods, time zones, and the point at which an unanswered page moves to the backup. Agree on a response target that fits the service and the team's capacity. A rota with blank shifts is an uncovered service, so give those gaps to the owner for a decision.

The primary needs enough access and training to assess an alert and contain harm. The backup needs the same practical access, even if a specialist may join later. Check that both can reach the alert channel and sign in from their expected location. A person's name on a calendar does not establish that they can respond.

Plan leave, shift swaps, and illness before the rota starts. Require the outgoing person to confirm who has accepted the next shift. If neither person can take a page, route it to a named duty lead who can apply the service's fallback.

The [Google SRE chapter on being on call](https://sre.google/sre-book/being-on-call/) offers a useful reference for designing the rota and keeping the work sustainable. Adapt the schedule to the people who will carry it, including their normal duties after a difficult night.

## What should wake the responder?

Page for conditions that need a timely human decision. Examples include an agent making unapproved changes, a service exposing restricted data, or a failed stop control. Send lower-urgency signals to a queue for the next staffed period. The service owner should agree on the distinction with the people carrying the rota.

| Signal                                 | Initial route                    | First decision                              |
| -------------------------------------- | -------------------------------- | ------------------------------------------- |
| Suspected unauthorized action          | Page the responder               | Stop further writes and preserve the record |
| Service failure with a safe fallback   | Alert the duty channel           | Confirm the fallback is working             |
| Quality concern without immediate harm | Queue for review                 | Check examples during staffed hours         |
| Alert system failure                   | Page through an independent path | Check service health and restore monitoring |

Each page should name the service, the observed symptom, and a link to the runbook. Include the time of the event and a way to find the affected work. Avoid putting customer content or secrets in a phone notification.

Review noisy alerts with the responder who received them. Remove duplicates, adjust thresholds, or add a better signal when a page cannot lead to a useful decision. The [Google SRE chapter on monitoring](https://sre.google/sre-book/monitoring-distributed-systems/) describes a service-focused approach to alerts.

## What can the responder do without approval?

Write down the actions the responder may take as soon as an alert arrives. These can include stopping new jobs, disabling an agent's write access, or switching users to a manual route. State who may approve each action and who must be told afterward. The authority should cover the likely harm, not just the easiest technical fix.

A pause needs a defined scope. Say whether it stops new requests, work already running, external calls, or all of them. Identify what happens to incomplete tasks and whether a person must check them before work resumes. The [pause and resume article](/blog/how-to-pause-and-resume-long-running-ai-agents) covers the mechanics to agree with the service team.

Keep restart authority separate where a restart could repeat a harmful action. The runbook should name the approver and the checks that person needs. If the approver cannot be reached, leave the safe state in place unless an agreed exception applies.

Security and business decisions may need other people. Link the rota to the [AI incident escalation paths](/blog/how-to-assign-roles-and-escalation-paths-for-ai-incidents), including who can contact customers and who can call a security responder.

## What belongs in the shift runbook?

Put the runbook where the responder can reach it even if the affected service is down. Start with the service owner, the current rota, and the backup contact. Follow with the alerts, the checks for each alert, and the commands or controls used to contain harm. Explain what a successful stop looks like.

Show how to find recent deployments, failed jobs, tool calls, and affected records. Link to the relevant view rather than asking a tired responder to search for it. The article on [tracing AI agent tool calls](/blog/how-to-trace-ai-agent-tool-calls-in-production) can help the service team decide what evidence to make available.

Access deserves its own check. Test the responder's permissions before the shift, and provide a secure route for urgent access if normal sign-in fails. Avoid shared credentials and keep secrets out of the runbook. If access changes, update the instructions and test them again.

Add a short incident note template with fields for impact, actions, decisions, and the next owner. Preserve the evidence needed for review without copying more customer data than the team needs. The [Google SRE incident chapter](https://sre.google/sre-book/managing-incidents/) is a useful reference for roles and incident records.

## How should vendor support fit the rota?

Map each outside dependency to an internal owner and a support contact. Check the contract for covered hours, contact channels, and any response commitment. Record the difference between a vendor acknowledging a request and restoring the service. If the vendor offers no after-hours support, decide whether the internal team can hold the service in a safe state until support returns.

The internal responder should know which symptoms warrant a vendor ticket and what details the vendor needs. Provide a ticket template with the service name, event time, impact, and safe diagnostic details. Do not send customer content unless the contract and internal rules allow it.

Agree on a fallback for cases the vendor cannot resolve during the shift. That might mean pausing dependent jobs, directing users to a manual process, or disabling a specific integration. Tell the business owner what work will wait and how staff will learn that the fallback is active.

Test the vendor contact route before relying on it. A valid account, current phone number, and permission to open a ticket are practical parts of coverage. Review those details when the contract, service, or support team changes.

## How should shifts hand over open work?

An outgoing responder should tell the incoming person about active incidents, recent changes, and alerts that need a decision. Include what has already been tried and what must stay paused. The incoming person should confirm receipt and ask about any unclear action. If the handoff fails, the duty lead needs to know that coverage may be incomplete.

Keep the note short enough to use during a page. Link to the incident record for details, and mark any customer communication that is still due. Identify the next check and the person responsible for it. Avoid leaving an open task with a team name where an individual needs to act.

After a difficult shift, arrange a handback to the service owner. The responder may need relief from normal work, while the owner takes charge of follow-up. Record any missing access, noisy pages, or uncertain authority while the details are fresh.

The [handover playbook](/resources/handover-playbook) can support the wider transfer of ownership. For the rota, keep the current shift record close to the alert channel and remove outdated contacts promptly.

## How can the team test coverage before launch?

Run a short exercise using a plausible alert from a service on the rota. Send the page through the normal channel and check that the primary can acknowledge it. If the primary does not respond within the agreed target, check that the backup receives the escalation. Confirm that the duty lead can act if both are unavailable.

Ask the responder to find the runbook, inspect the service, and use a safe test of the pause control. Verify that stopping new work has the intended effect on work already running. If the live control cannot be tested safely, arrange a separate test environment and record what it cannot prove.

Include a vendor failure or lost access in another exercise. The aim is to find a workable next step, not to catch a person out. Record gaps, give each fix an owner, and set a date to test the fix again.

Repeat the exercise when the service gains new permissions, changes its fallback, or moves to a different support team. Until an unresolved gap is fixed, the service owner should accept the restriction on after-hours work and tell affected users what to expect.
