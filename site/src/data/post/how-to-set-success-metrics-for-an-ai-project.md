---
title: How to set success metrics for an AI project
description: Set AI project success metrics that connect business outcomes, quality, cost, adoption and risk to a clear decision.
publishDate: 2026-11-30
updatedDate: 2026-11-30
shortAnswer: Set success metrics for an AI project by naming the business outcome, measuring the current process, and agreeing on a target before launch. Track quality, cost, adoption and risk alongside that outcome. Assign an owner to each measure and decide what evidence will trigger expansion, revision or a stop.
fullAnswer: Set AI project success metrics around a business outcome that someone can verify. Start with the work the project should change and record how that work performs without the tool. Then agree on a target, a measurement method and a decision date before the team launches. A support team, for example, might seek faster resolution without reducing the quality of replies. Its measures should include time spent on review and rework, not just the time needed to draft a response. The team should also track the cost of the workflow and whether staff use it for the cases in scope. Give each measure an owner and set limits for errors or other harms. At review, compare like cases, examine missing data and decide whether to expand, change or stop the project. Keep the result with the evidence behind it so the next decision has a sound starting point.
keyTakeaways:
  - Choose a business outcome and measure the existing process before launch.
  - Count review, rework and operating costs alongside the work the AI tool performs.
  - Set quality and risk limits before judging whether a project can expand.
  - Give each measure an owner and record the decision made from the evidence.
faq:
  - q: What is a good success metric for an AI project?
    a: A good success metric measures a change in the work the business cares about. For a support workflow, that could be the time needed to resolve an eligible case, provided the team also checks reply quality and rework.
  - q: How do we measure savings from an AI project?
    a: Compare the full cost of the existing process with the full cost of the AI-supported process for similar work. Include review, rework and tool costs, then distinguish estimated staff time saved from spending the business has actually avoided.
  - q: What if an AI project meets its speed target but makes more errors?
    a: Check the agreed error limit and the severity of the failures. If the project breaches a stop condition, pause or restrict the affected use while the owner investigates, even if the speed target was met.
category: operating-model
tags:
  - ai-pilots
  - production-readiness
sources:
  - title: AI Risk Management Framework
    url: https://www.nist.gov/itl/ai-risk-management-framework
    publisher: National Institute of Standards and Technology
    retrieved: '2026-11-30'
  - title: 'Rules of Machine Learning: Best Practices for ML Engineering'
    url: https://developers.google.com/machine-learning/guides/rules-of-ml
    publisher: Google
    retrieved: '2026-11-30'
  - title: Monitoring Distributed Systems
    url: https://sre.google/sre-book/monitoring-distributed-systems/
    publisher: Google
    retrieved: '2026-11-30'
author: dmitri
relatedResources:
  - adoption-telemetry-dashboard-template
---

## Which business outcome should the project improve?

Knowing how to set success metrics for an AI project starts with a decision about the work. Name the result the business wants to change, the people affected and the cases in scope. A support lead might want eligible customer cases resolved faster. A finance lead might want fewer late invoices after staff review a draft.

Choose an outcome that still matters if the tool changes. A count of generated replies describes activity, but it cannot show whether customers received useful answers. A resolution measure can get closer to that aim, provided the team also checks quality and follow-up work.

Write the decision beside the measure. For example, the support lead may need to decide whether to extend drafting to another queue. The measure must cover cases that resemble that queue, not just the easiest cases from a trial.

Keep the first scorecard narrow enough that each measure has a purpose. If a measure cannot affect a decision, explain why the team collects it or leave it out.

## How do we establish a useful baseline?

Record the current process before changing it, using the same case boundaries planned for the trial. For support, note when a case enters the queue and when the issue is resolved. Include review, corrections and later contact about the same issue.

Pick a period that captures normal variation in the work. Record known disruptions, such as a product launch or a staffing change, so the comparison has context. The baseline needs a source and an owner, not just a figure copied into a slide.

If past records lack detail, observe a sample of current cases and record how they were chosen. A sample drawn only from quick cases will give the project an easy target. Keep the case selection rule with the results so another reviewer can see what the comparison covers.

When a clean baseline is unavailable, say so before launch. Run a comparison on similar cases where practical, or treat the first results as an estimate. Do not present an uncertain estimate as a proven gain.

## Which measures belong on the scorecard?

Use a small set of measures that covers the outcome and the conditions for reaching it safely. The table shows a starting point for a support drafting project. Each team should adapt the measures to its own work.

| Measure                | What to record                                          | Decision it supports                  |
| ---------------------- | ------------------------------------------------------- | ------------------------------------- |
| Resolution time        | Time from case entry to resolution, including follow-up | Whether the workflow improves service |
| Reply quality          | Review findings for a defined sample of eligible cases  | Whether the output is fit to send     |
| Cost per resolved case | Tool spend and staff time across the full workflow      | Whether the change is worth its cost  |
| Use by staff           | Eligible cases where staff use the draft                | Whether the workflow fits the work    |
| Harmful errors         | Errors grouped by type and severity                     | Whether to restrict or pause the use  |

Averages can hide a slow or harmful group of cases. Show the spread where the decision depends on it, and review cases that took unusually long. Keep the definition of an eligible case stable across the comparison.

The [adoption telemetry article](/blog/adoption-telemetry-measuring-if-ai-is-actually-used) covers use in more detail. Use the scorecard to connect that evidence to the outcome, rather than treating use as the outcome itself.

## How should we set targets and stop conditions?

Set targets before the team reviews trial results. The business owner should choose the desired change using the baseline, the cost of the work and the decision at stake. Record why that target matters and who agreed to it.

Set separate limits for quality and harm. A faster workflow can still fail if staff send inaccurate advice or expose data. Describe the errors that require a pause, the person who can make that call and the route for reporting the issue.

Make the response proportionate to the finding. A pattern of minor formatting errors may call for a change to the review process. A serious error in a customer-facing reply may call for an immediate pause and a check of other affected cases.

Do not let a single combined score conceal a failed limit. Show the outcome, cost and quality measures separately when the owner makes the decision. The [risk management guidance](https://www.nist.gov/itl/ai-risk-management-framework) offers a broader context for considering harms throughout the work.

## How do we count the full cost of the work?

Count the work needed to reach a usable result, not just the tool call. In a support workflow, that includes preparing the case, reviewing the draft, correcting errors and handling follow-up. Add the tool charges and any other costs the team can attribute to the workflow.

Divide the cost for the period by the number of cases that reached the agreed outcome. Keep cases that needed rework in the calculation. If staff abandon a draft and finish the case by hand, count that effort too.

Use the same boundary for the old and new process. A comparison that counts staff review only for the old process will make the new workflow look cheaper than it is. Where costs are shared, state the allocation method and test how much the result changes under another reasonable method.

Separate capacity released from cash saved. Staff may use time elsewhere without reducing spending. The [cost per outcome answer](/faq/how-is-cost-per-outcome-measured) and the article on [shared tool costs](/blog/how-to-allocate-shared-ai-tool-costs-across-departments) cover related accounting choices.

## How can we tell whether the tool caused the change?

Compare similar work under similar conditions whenever the team can do so fairly. One option is to keep a comparable group of cases in the existing process while another group uses the new workflow. Record how cases enter each group and check whether their difficulty differs.

If a parallel comparison is not practical, compare the trial with the baseline and list other changes. Staffing, case mix, policy and seasonal demand can all affect the outcome. A change in resolution time alone cannot establish which factor caused it.

Look beyond the overall result when the cases differ. A workflow may help with routine requests while making complex cases slower. Report the relevant groups separately and avoid extending a result beyond the cases the team actually measured.

The [machine learning practice guide](https://developers.google.com/machine-learning/guides/rules-of-ml) discusses measurement and the gap between testing and real use. For this decision, keep the case selection rule and the limits of the comparison next to the reported result.

## How should the team check quality and missing data?

Agree on a review method before measuring the tool. Describe what makes a reply acceptable, who will inspect it and how reviewers should record an error. Include cases where staff rejected or rewrote the draft, since those cases reveal work the tool did not complete.

Sample from the full eligible workload, not only from outputs the team expects to be good. Include difficult cases and cases from relevant customer groups. Record the sample rule and the number reviewed so a reader can judge how much the result covers.

Treat missing records as a finding. If the team cannot match a draft to its final reply, it cannot reliably assess the draft's contribution to that case. Show how much of the workload has usable records and investigate gaps before drawing a broad conclusion.

Protect the records used for review. Limit access to people who need it, and remove customer details when the check does not require them. The [support reply review article](/blog/how-to-review-ai-generated-customer-support-replies) offers a place to work through the review process in more detail.

## Who owns each measure after launch?

Give every measure a named owner who can obtain the data and explain its limits. The business owner should also name the person who can approve expansion, request changes or stop the workflow. Those roles may sit with different people.

Record the source, calculation, review cadence and escalation path for each measure. Keep the version of the workflow with the result, including any material changes to its model, instructions or access to tools. A result from an earlier setup may not describe the current one.

Monitoring needs to continue after the initial decision. Check whether the data still arrives, whether the case mix has changed and whether errors are appearing in new forms. The [service monitoring guidance](https://sre.google/sre-book/monitoring-distributed-systems/) is useful when choosing signals that prompt a response.

Make ownership durable when people move roles. The [handover article](/blog/handing-over-ai-leadership-to-an-internal-owner) covers the transfer of responsibility. A dashboard without an owner cannot decide what to do when its measures change.

## What should happen at the decision review?

Bring the scorecard, comparison method, quality findings and cost assumptions to the review. The decision owner should state which target was met, which limit was breached and where the evidence remains incomplete. Include the views of staff who review or handle the affected work.

If the outcome improves and the limits hold, the owner can approve a defined expansion. Specify the next group of cases, the checks that remain in place and the conditions for returning to review. A result from a narrow trial should not grant open-ended approval for different work.

If results are mixed, choose the change that addresses the observed problem and repeat the relevant measurement. A team might restrict the workflow to a case type with acceptable quality, for example. If a stop condition is breached, pause the affected use and assign an owner to investigate.

Record the decision and its evidence in a place the team can find later. If the evidence is too weak, keep the scope limited while the team collects a better comparison.
