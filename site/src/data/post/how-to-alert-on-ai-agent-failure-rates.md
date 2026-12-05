---
title: How to alert on AI agent failure rates
description: Learn how to alert on AI agent failure rates with task outcomes, thresholds, and a response plan.
publishDate: 2026-12-05
updatedDate: 2026-12-05
shortAnswer: Alert on AI agent failure rates by counting failed completed tasks against all eligible completed tasks, then notifying an owner when the rate exceeds a chosen threshold. Add separate alerts for severe individual failures and missing telemetry, so low traffic or broken reporting cannot hide an incident.
fullAnswer: Alert on AI agent failure rates by measuring failed tasks against eligible completed tasks and routing sustained breaches to an owner. Start with a task outcome that reflects what the user needed, rather than counting every failed tool call as a failed task. Record successes and failures consistently, including tasks that end after retries or human review. Choose a threshold from the service's tolerance for harm and its observed traffic. For low-volume workflows, alert on individual serious failures as well as the rate. A separate signal should detect missing events or stalled tasks, because a quiet dashboard can mean the reporting path has failed. Each alert needs a named responder, a link to task traces, and a clear first action. Test the rule with known failures before relying on it during a release. Review false alarms and missed incidents after deployment, then adjust the rule without changing the meaning of its underlying counts.
keyTakeaways:
  - Count final task outcomes rather than treating every tool error as a failed task.
  - Use separate alerts for sustained failure rates, serious individual failures, and missing telemetry.
  - Give each alert an owner, a trace link, and a first response action.
  - Test alerts with known outcomes and review both missed incidents and false alarms.
faq:
  - q: Should every failed tool call trigger an alert?
    a: Usually no. A task may recover from a failed tool call and still finish correctly. Track tool errors as diagnostic signals, and alert on them when they indicate a serious fault or a threat to task completion.
  - q: What if the agent handles very few tasks?
    a: Use the failure rate as context, but do not rely on it alone. Alert on a serious individual failure, and check for tasks that remain unresolved or stop producing events.
  - q: Who should receive an agent failure alert?
    a: Send the alert to the team that can contain the problem and investigate the workflow. Name a backup and an escalation path for cases that affect customers, sensitive data, or external actions.
category: agentic-architecture
tags:
  - agentic-architecture
  - production-readiness
sources:
  - title: Alerting rules
    url: https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/
    publisher: Prometheus
    retrieved: '2026-12-05'
  - title: Monitoring Distributed Systems
    url: https://sre.google/sre-book/monitoring-distributed-systems/
    publisher: Google
    retrieved: '2026-12-05'
  - title: Metrics
    url: https://opentelemetry.io/docs/concepts/signals/metrics/
    publisher: OpenTelemetry
    retrieved: '2026-12-05'
author: dmitri
relatedResources:
  - agent-evals-ci-starter
---

## What should count as an agent failure?

To decide how to alert on AI agent failure rates, start with the outcome the user expected. A support agent that cannot send a required reply has failed that task, even if its model returned text. A tool call that fails and then succeeds after a retry may still produce a successful task.

Write the outcome rules with the team that owns the workflow. Include failed actions, invalid results, and tasks that expire without a usable result. Decide how to treat a customer cancellation or a handoff to a person. Those outcomes may deserve their own counts rather than being folded into failures.

A task can appear complete before someone checks its result. Record that distinction explicitly. An automated check can catch a missing field, while a later review may find a harmful or incorrect answer. The alert can use the best outcome available at the time, with a separate path for later corrections.

Link the outcome to the [agentic workflow](/glossary/agentic-workflow) that produced it. This keeps the rule tied to a service people use, rather than to a model response alone.

## Which events should feed the rate?

Give each task a stable identifier when work starts. Record its workflow, start time, final outcome, and completion time. Keep the link to the trace where responders can inspect the relevant tool calls. Avoid putting customer text or other sensitive material into metric labels.

Count each eligible task once, after it reaches a terminal outcome. Retries, duplicate event delivery, and repeated status updates should not create extra completed tasks. Deduplicate by task identifier before producing the counts. If a task can be reopened, agree on how its final outcome is revised.

Use failed eligible tasks as the numerator and all eligible completed tasks as the denominator. Both counts must cover the same workflow and time window. Do not include running tasks in the denominator while leaving their eventual failures out of the numerator. Track those unresolved tasks separately.

If late reviews change outcomes, preserve the original event and the correction in a durable record. Reconcile counts from that record rather than assuming a counter can be safely decremented. The [OpenTelemetry metrics guide](https://opentelemetry.io/docs/concepts/signals/metrics/) describes the metric signals and attributes available to carry these measurements.

## How should the alert calculate a failure rate?

For each alert window, divide the count of failed eligible tasks by the count of all eligible completed tasks. Aggregate counts before dividing when several workers serve the same workflow. Averaging worker-level rates can give a quiet worker the same weight as a busy one.

Choose a window that fits the pace of the service. A short window can expose a sudden break, but its rate can swing sharply when few tasks finish. A longer window can show a persistent problem, though it may respond slowly. Use more than one view when both risks matter.

A starting rule can compare the rate with a threshold and require the breach to persist. Set the threshold from observed outcomes and the harm the workflow can cause. Record who approved it and why. The [Prometheus alerting rules documentation](https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/) describes a way to hold an alert pending before it fires.

When no eligible tasks finish, the rate has no useful denominator. Treat that state as unknown or idle, not as a clean bill of health. Use task volume and expected activity to tell the difference.

## What should happen when traffic is low?

A rate alone is a poor guide when only a few tasks complete. One failed task can dominate the window, while a minimum-volume condition can suppress the alert entirely. Both behaviors need an explicit choice by the service owner.

Keep a separate alert for an individual failure that needs prompt attention. A rejected payment instruction might need review even when the overall rate looks acceptable. Route lower-impact failures to a queue or dashboard if immediate interruption would add little value.

Also watch for tasks that remain open beyond the workflow's expected completion time. A stalled agent may never emit a failed terminal outcome, so its work will be absent from the completed-task rate. Set the age limit from the task's normal duration and the cost of delay.

For workflows with intermittent demand, compare activity with the expected operating schedule. An idle period may be normal. A missing heartbeat or a growing queue during expected activity deserves a different response from a genuine absence of requests.

## How can alerts distinguish symptoms from causes?

Page on the outcome that matters to users, then attach diagnostic context. The failure rate tells the responder that completed work is going wrong. Tool errors, model errors, latency, and retry counts can help locate the cause without each producing a separate page.

The [Google SRE monitoring chapter](https://sre.google/sre-book/monitoring-distributed-systems/) discusses alerting on symptoms and using other signals to investigate causes. Apply that distinction to the workflow. If a dependency fails but the agent recovers and completes the task, the team may need a warning rather than an incident page.

Some causes still need direct alerts. A denied safety check, an attempted unauthorized action, or loss of access to a critical tool can demand attention before the task outcome is known. Agree on those cases with the teams responsible for security and operations.

Keep labels useful for grouping, such as workflow and deployment version. Avoid a separate time series for every task or customer. Put task identifiers in logs or traces instead, with access controls suited to the data they contain.

## What should an alert tell the responder?

The alert should identify the affected workflow, the observed rate, the threshold, and the time window. Include the number of failed tasks and the number of eligible completed tasks. Counts help the responder judge whether the rate reflects a broad fault or a small sample.

Give the alert a named owner and a backup route. Link to a dashboard, a sample of affected traces, and the response instructions. The first action should be specific to the workflow, such as checking whether failed requests can be safely held for review.

| Alert context | What the responder needs                                      |
| ------------- | ------------------------------------------------------------- |
| Outcome       | The affected workflow, failure count, and eligible task count |
| Scope         | The time window and any affected release or dependency        |
| Evidence      | Links to task traces and recent changes                       |
| Response      | The owner, backup route, and safe containment action          |

Trace access should follow the same data rules as the workflow itself. The article on [tracing agent tool calls](/blog/how-to-trace-ai-agent-tool-calls-in-production) covers the evidence a responder can inspect. Keep the alert message free of raw prompts and customer records.

## When should the team pause or roll back the agent?

A failure-rate breach should start a response, not automatically prove that a release caused the fault. Check whether the increase began after a deployment and whether it is confined to the changed version. A shared dependency or a change in incoming tasks may affect old and new versions alike.

Before an incident, agree on the conditions for pausing work, switching to a human queue, or rolling back a release. The choice depends on whether the agent can take external actions and whether those actions can be safely undone. A read-only draft workflow may have a different response from a workflow that sends payments.

Containment also needs a plan for tasks already in progress. Decide whether to let them finish, stop them, or reconcile their external effects before retrying. A retry without that check can repeat an action that already succeeded.

Use the [rollback procedure](/blog/how-to-roll-back-an-ai-agent-deployment) for release reversal. For long-running work, agree on a safe pause and resume path before an alert requires it.

## How do you test the alert before relying on it?

Feed known task outcomes through the same event path used in production. Include successful tasks, terminal failures, recovered tool errors, and duplicate events. Check that the resulting counts match the expected eligible tasks. A test that bypasses the event path cannot prove that real outcomes reach the alert.

Exercise the threshold and hold period with controlled test data. Confirm that a sustained breach reaches the intended responder and that a brief breach behaves as designed. Test the no-traffic case and a broken telemetry path separately. Neither should look like a successful run of completed tasks.

Include a task that stalls without emitting a final outcome. Check that the age or queue alert catches it. Then introduce a late outcome correction and verify the reconciliation process. Keep external actions disabled or isolated during these tests.

Record the observed result and fix gaps before enabling paging. The [agent evals starter](/resources/agent-evals-ci-starter) can help structure checks on agent behavior. Alert delivery and event integrity still need their own tests.

## How should the team tune the rule after launch?

Review each alert against the task records and the action taken. Ask whether the responder found a real service problem, whether the page arrived in time, and whether the linked evidence was enough to act. Compare these findings with failures found through support or later review.

A noisy rule may need a different window, a hold period, or a better outcome definition. Do not simply raise the threshold to make pages disappear. First check whether retries, duplicate events, or a change in task mix have distorted the counts. Keep a record of each threshold change and its reason.

Missed incidents call for the same care. A minimum-volume condition, delayed event, or task that never reached a terminal state can leave the rate looking healthy. Add the missing signal where it belongs instead of forcing every condition into the rate alert.

Review the rule when the workflow, its traffic, or its risk changes. Assign an owner to verify that event collection, routing, and the response instructions still match the service.
