---
title: How to replay failed AI agent runs
description: Replay failed AI agent runs safely by capturing state, checking past actions, and testing before resuming live work.
publishDate: 2026-12-01
updatedDate: 2026-12-01
shortAnswer: Replay a failed AI agent run by restoring its saved state in an isolated environment and checking which actions already took effect. Use recorded tool responses to investigate the failure, then resume live work only after reconciling external actions, confirming permissions, and setting a clear stop condition.
fullAnswer: |-
  A safe replay of a failed AI agent run starts with a saved execution record and a check for actions that already took effect. The record should tie the original request to the agent's inputs, tool calls, responses, settings, and last known state. It should also show where the run stopped and what remains uncertain.

  Start in an isolated environment. Feed the agent recorded responses when you need to inspect its path without changing outside systems. A fresh model call can take a different path, so treat that run as a test rather than an exact reconstruction. Before any live retry, check the destination system for completed or pending actions. Reuse the original action key where the destination supports it, and ask an owner to resolve outcomes that remain unclear. Keep the replay record alongside the original so reviewers can see what changed, what stayed fixed, and why the run was allowed to continue.
keyTakeaways:
  - Separate an offline investigation from a live attempt to complete the task.
  - Treat an action with an unknown outcome as unresolved until the destination confirms its state.
  - Keep the original record, replay inputs, differences, and approval together for review.
  - Stop a live replay when its scope, permissions, cost, or expected outcome becomes unclear.
faq:
  - q: Can I replay a failed run without calling the model again?
    a: Yes. If the original model outputs and tool responses were saved, you can feed them back through the surrounding workflow. This tests the recorded path, but it does not show what a fresh model call would produce.
  - q: What if the agent sent a request but received no response?
    a: Treat the action as unresolved. Check the destination using its request or business identifier before sending anything again. If the destination cannot confirm the outcome, hold the replay for an owner to investigate.
  - q: Should a replay use the same credentials as the original run?
    a: Use isolated, limited credentials for investigation. A live continuation needs current authorization for its specific task, not a copy of an expired or overly broad credential from the original run.
category: agentic-architecture
tags:
  - agentic-architecture
  - production-readiness
sources:
  - title: Traces
    url: https://opentelemetry.io/docs/concepts/signals/traces/
    publisher: OpenTelemetry
    retrieved: '2026-12-01'
  - title: Making retries safe with idempotent APIs
    url: https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/
    publisher: Amazon Web Services
    retrieved: '2026-12-01'
  - title: Transactions
    url: https://www.postgresql.org/docs/current/tutorial-transactions.html
    publisher: PostgreSQL Global Development Group
    retrieved: '2026-12-01'
author: dmitri
relatedResources:
  - agent-evals-ci-starter
---

## How do you replay failed AI agent runs safely?

How to replay failed AI agent runs safely depends on what the original run already changed. Start by preserving its record and stopping any automatic retry while you inspect it. Find the failed step, its inputs, and the last confirmed result. Separate what the logs show from what the team still needs to verify.

Next, choose the purpose of the replay. An investigation uses saved inputs and responses to examine the path without contacting live systems. A live continuation tries to finish the original business task and needs stronger checks. Record that choice before an operator starts either path.

Keep the original run intact and give the replay its own identifier. Link the records so an owner can follow the task across both attempts. Note the person who authorized the replay and the reason for it. If the record is incomplete, say which parts cannot be reconstructed instead of silently filling the gaps.

## What should you save before a run fails?

Save the request, relevant conversation state, and the instructions supplied to the agent. Record the model and application settings that shaped the run, along with the version of each tool interface. Keep the order of model outputs, tool requests, tool responses, and decisions made by the workflow.

A useful record also captures state at each safe restart point. Include the pending work, completed work, and references to any external actions. Store enough context to explain why the agent chose its next step. The article on [tracing agent tool calls](/blog/how-to-trace-ai-agent-tool-calls-in-production) covers the surrounding record in more detail.

Link each tool call to the run and its parent step. [OpenTelemetry's trace documentation](https://opentelemetry.io/docs/concepts/signals/traces/) is useful when choosing how to connect work across services. A trace alone may omit business state or the content needed for a replay, so check both before relying on it.

Protect the record as you would the data it contains. Exclude credentials, limit access to sensitive inputs, and set retention rules with the data owner. If a saved value must be masked, note whether the mask prevents an exact investigation.

## How do you choose where to restart?

Restart from the last state you can verify, not merely the last line in a log. Check that the saved state matches the tool responses and business records around it. A saved checkpoint can be stale if an outside action completed after the checkpoint was written.

For an offline investigation, start earlier when the cause is unclear. This lets you inspect the decisions that led to the failed step. If the inputs before that point are missing, label the result as a partial reconstruction. Do not present a guessed input as part of the original record.

For live continuation, choose a point that avoids repeating confirmed work. Check whether a later callback, another worker, or a person has already completed the task. The owner should resolve conflicts before the agent can proceed. The guide to [pausing and resuming agents](/blog/how-to-pause-and-resume-long-running-ai-agents) covers the handoff around saved state.

Keep a note of the restart point and the evidence behind it. If the evidence changes during review, select a new point and preserve the earlier decision. That history helps explain why the replay followed a particular path.

## How do you replay without changing live systems?

Run the investigation in an isolated environment with test data where possible. Replace live tool endpoints with recorded responses or controlled test services. Block outbound paths that could send messages, move money, change records, or start other jobs. Test the block before loading a real run record.

Use saved model outputs when the goal is to inspect the original path. Feed each response back at the matching step and check how the workflow handles it. If a tool call differs from the recorded request, stop and mark the divergence. A response meant for another request could hide the fault you are trying to find.

A fresh model call answers a different question: what might happen with these inputs now? Keep that result separate from the recorded path. Changes in model behavior, available data, or tool output can produce a different route through the task. Record those changes beside the result rather than calling it an exact replay.

Avoid copying production secrets into the test environment. Grant reviewers access only to the data needed for the case. Remove or mask sensitive content where that still leaves the failure visible.

## How do you check whether an action already happened?

Inspect each action that could change an outside system before allowing a live continuation. A timeout or missing response leaves the outcome uncertain. Search the destination using the business identifier, request identifier, or other reference saved with the original call. Check for pending work as well as completed work.

| Original action state | Replay decision                                              |
| --------------------- | ------------------------------------------------------------ |
| Confirmed complete    | Preserve the result and skip the action.                     |
| Confirmed absent      | Retry only after checking authorization and scope.           |
| Pending or unknown    | Hold the action and ask the destination owner to resolve it. |

Use a stable action key when the destination supports safe retries. The same business action should retain its key across attempts, while a genuinely new action needs a new key. The [AWS discussion of safe retries](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) explains why callers and services need a shared understanding of retry intent.

A key is not proof that an action did or did not happen. Check the destination's rules for key scope and expiry before relying on it. If those rules do not cover the original attempt, reconcile the business record instead. See [preventing duplicate agent actions](/blog/how-to-prevent-duplicate-ai-agent-actions-on-retries) for the wider design.

## What should change between the original run and the replay?

Change only what the investigation needs, and write down each difference. You may need a fixed tool response, a corrected input, or a revised workflow version. Keep a copy of the original values so reviewers can tell which change affected the result. When several things change at once, the cause is harder to isolate.

Use current permissions for any live continuation. An old credential may have expired or may grant access the task no longer needs. Give the replay only the permissions required for its approved actions. If the task needs a person to approve an action, require that approval again when the earlier approval no longer applies.

Keep stored state and business updates consistent at the boundary you control. The [PostgreSQL transaction tutorial](https://www.postgresql.org/docs/current/tutorial-transactions.html) describes how database work can be grouped within a transaction. That boundary does not automatically cover a separate external service. Record the external result and reconcile it before treating the whole task as complete.

Compare the replay against the original at each meaningful step. Flag changes in tool choice, arguments, outputs, and final result. A successful exit alone does not show that the business task was completed correctly.

## When is it safe to continue the task live?

A live continuation needs a named owner, an agreed scope, and a known restart point. The owner should review unresolved actions and confirm that the task still has a business purpose. The destination systems must be available, and the replay must have current permission to use them.

Set limits before starting. Specify which tools the agent may call, what it may change, and when it must stop. Put spending and time limits around the attempt where the workflow supports them. Route an unexpected action to a person instead of letting the agent expand its own scope.

Prevent the original worker and replay worker from acting on the same task at once. Check for late callbacks and queued jobs before release. Use a lock or another ownership check that the workers actually enforce, and verify it remains valid during the run. If ownership is lost, stop before issuing another external action.

Watch the continuation against the expected path. Pause if the agent asks for a new recipient, a broader permission, or an action outside the approved task. An operator can then inspect the difference and decide whether a new approval is needed.

## What should you keep after the replay?

Store the replay result beside the original run, with links to the supporting records. Include the restart point, selected mode, changed inputs, tool outcomes, and final business state. Mark any uncertainty that remains, including actions the team could not verify. Keep the approval and the reason for it with the same case.

Turn a repeatable failure into a test using data that the team is allowed to retain. The test should name the expected behavior and the action that must not recur. Check the relevant failure path as well as the result after a fix. The [agent evals starter](/resources/agent-evals-ci-starter) provides a place to build that check into a test workflow.

Close the case only when the task owner can account for the outcome. If an outside system cannot confirm an action, leave that item open and assign follow-up. Where the replay exposed a missing record or unsafe retry path, put the fix into the workflow before relying on the same recovery method again.
