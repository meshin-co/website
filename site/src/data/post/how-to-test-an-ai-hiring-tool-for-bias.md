---
title: How to test an AI hiring tool for bias
description: Test an AI hiring tool by comparing selection outcomes, checking data quality, and investigating gaps before use.
publishDate: 2026-11-29
updatedDate: 2026-11-29
shortAnswer: Test an AI hiring tool for bias by comparing selection outcomes across groups at each hiring stage. Check the data, investigate gaps, and test whether the tool measures job-related criteria. Document limits, give candidates a way to challenge decisions, and repeat the checks when the tool or process changes.
fullAnswer: A useful bias test follows candidates through the hiring process and compares outcomes at each decision point. Start by recording what the tool sees, what it returns, and how recruiters use its output. Then compare selection rates across groups using data collected for that purpose. A gap is a reason to investigate, not a verdict on its own. Check whether the records cover everyone who entered the stage and whether small groups make the result hard to interpret. Test the criteria against the work, review accessibility, and look for cases where a human decision changed the tool's result. Agree on who can pause use and what evidence is needed before the tool returns. Keep sensitive data apart from routine hiring access, and ask employment and privacy counsel to review the plan. Vendor results can help, but they do not replace a test of your own workflow.
keyTakeaways:
  - Compare outcomes at each hiring stage, including decisions made after the tool returns a result.
  - Check whether the inputs and scoring criteria relate to the job before treating a score as evidence.
  - A small or incomplete dataset can leave a bias test inconclusive.
  - Give a named owner authority to investigate gaps and pause use.
faq:
  - q: Can a vendor's bias report replace our own test?
    a: Use the report to understand the vendor's methods and known limits. Test your own hiring workflow as well, because your candidate pool, settings, and use of scores may differ from the vendor's test.
  - q: What if we do not have enough candidates for a reliable comparison?
    a: Mark the result as inconclusive rather than treating it as a pass. Limit use, review the criteria and individual decisions, and seek qualified statistical and legal advice before collecting more data.
  - q: Does a human review make an AI hiring tool fair?
    a: A human review can catch problems if the reviewer has time, context, and authority to change the outcome. Test the final decision as well as the tool's output to see whether review changes the pattern.
category: governance
tags:
  - ai-governance
  - ai-register
sources:
  - title: AI Risk Management Framework
    url: https://www.nist.gov/itl/ai-risk-management-framework
    publisher: National Institute of Standards and Technology
    retrieved: '2026-11-29'
  - title: Artificial Intelligence and Algorithmic Fairness Initiative
    url: https://www.eeoc.gov/ai
    publisher: U.S. Equal Employment Opportunity Commission
    retrieved: '2026-11-29'
  - title: Disability Discrimination
    url: https://www.eeoc.gov/disability-discrimination
    publisher: U.S. Equal Employment Opportunity Commission
    retrieved: '2026-11-29'
author: dmitri
relatedResources:
  - ai-governance-starter-kit
---

## Where should a bias test start?

To decide how to test an AI hiring tool for bias, map every point where it can affect a candidate. Include sourcing, screening, ranking, interviews, and later review where they apply. Record whether the tool rejects someone, orders a list, or gives a recruiter information. The same score can have different effects depending on how staff use it.

Write down the job, location, candidate pool, tool version, settings, and period covered by the test. Name the person who can obtain records and the person who can pause use. If several tools shape the process, give each a separate record before studying their combined effect.

Add the workflow to the [AI system register](/glossary/ai-register), with a link to the test plan and decision record. The [risk management framework](https://www.nist.gov/itl/ai-risk-management-framework) offers a wider basis for organizing that work. For this test, the immediate aim is narrower: trace each candidate from entry to the next decision.

## Which hiring records should we collect?

Build a dataset that follows the same unit throughout the test. If a person can apply for several jobs, decide whether the unit is the person or the application. Keep the job and stage attached to each record so unlike decisions are not mixed by accident.

For every candidate who enters a stage, capture the outcome, the tool output, and any human override. Include withdrawals, missing scores, and cases the tool could not process. A file containing only successful candidates cannot show the full selection pattern.

Separate sensitive group information from records used for routine hiring decisions. Ask candidates for data only through an approved process, allow for non-disclosure, and restrict who can join it to outcome records. Do not guess a person's identity from a name, photo, voice, or address. Agree on access, retention, and deletion with the people responsible for privacy.

Before analysis, reconcile counts with the source systems and investigate missing stages. Keep a note of exclusions and their reasons. If a vendor holds part of the process, agree how its records will be matched without exposing more candidate data than needed.

## How do we compare selection outcomes?

For each stage, divide the number selected from a group by the number from that group who entered it. Compare those rates with a clearly identified reference group, using the same job and period. Show both the counts and the rates to the people allowed to see the underlying results.

A comparison can reveal where to look, but it cannot explain the cause by itself. A gap may reflect the tool, an earlier stage, human choices, missing records, or several factors together. The [hiring and algorithmic fairness material](https://www.eeoc.gov/ai) is a useful starting point for reviewing employment selection practices.

| Check              | What to inspect                                               |
| ------------------ | ------------------------------------------------------------- |
| Entry to the stage | Who was considered, including candidates with missing outputs |
| Tool output        | Scores, rankings, or recommendations before human review      |
| Final outcome      | Selection after review, including overrides and withdrawals   |

Keep the comparison group and method fixed for the planned analysis. Examine relevant combinations of characteristics where the data supports them, while protecting small groups from identification. Suppress identifying detail in shared reports, but retain a restricted record of the analysis.

## What if a group is too small to assess?

A small group can produce a large-looking rate difference from very few decisions. Report the counts beside each rate and ask a qualified analyst to assess uncertainty. Where the evidence is too thin, mark the result as inconclusive rather than safe.

Do not pool unrelated jobs just to make the calculation look more stable. Different roles can use different criteria, candidate pools, and decision points. If pooling is useful, explain why the combined cases are comparable and also inspect the separate results where feasible.

An inconclusive result still calls for a decision about use. The owner might restrict the tool to advice, require closer review, or pause the affected stage. Those steps reduce reliance while the team checks the criteria and gathers evidence through an approved process.

Avoid filling gaps by guessing sensitive traits or purchasing unverified demographic data. Candidates may choose not to disclose information, and the missing group can differ from the group that responds. Record that limit alongside the results, especially when it affects who is represented.

## How do we check what the tool scores?

Ask the hiring team to connect each scored criterion to work the role requires. Keep the job description, scoring instructions, and evidence for that connection together. Question features that seem convenient to measure but have no clear link to the job.

Request the vendor's description of inputs, outputs, intended use, and known limits. Ask what data supported its tests, which groups were studied, and whether the tested settings match yours. A report without methods, counts, or a defined population leaves little to verify. The [vendor assessment questionnaire](/blog/ai-vendor-assessment-questionnaire-template) can help organize those requests.

Run controlled checks on representative test applications where that is practical and permitted. Change an irrelevant detail while keeping job-related evidence consistent, then inspect whether the result changes. Use these tests to find behavior worth investigating, not to estimate the rate of unfair decisions across real applicants.

Set test cases aside from any examples used to tune the process. Keep expected results and the reason for each expectation in the record. If the vendor changes the model or scoring rules, rerun the checks against the version used for hiring.

## How should we test accessibility and adjustments?

Walk through the process with the people who handle candidate requests and accessibility. Check whether the tool imposes time limits, relies on speech or video, or requires a format some candidates cannot use. Ask how a candidate can request a different route before the tool affects the decision.

Test the alternate route as a real hiring process, not as an exception left to improvisation. Give staff clear instructions for receiving requests, arranging an appropriate option, and recording the outcome without sharing unnecessary medical details. The [disability discrimination guidance](https://www.eeoc.gov/disability-discrimination) is a starting point for the employment review.

Look for candidates who abandoned a step or could not obtain a score. Their absence from a completed-score report can hide a barrier. A reviewer should examine whether the process gave them a workable way to demonstrate the job-related criteria.

Get advice on the relevant duties for the location and role. Avoid asking candidates to disclose a diagnosis merely to make the test dataset more complete. Keep any sensitive records under separate access controls and report patterns without identifying individuals.

## What should human reviewers check?

Reviewers need the job criteria, the tool output, and enough context to challenge that output. Give them a clear way to disagree and record the reason. A reviewer who can only accept the score adds little evidence about the final decision.

Sample cases from different parts of the ranked list, including cases near any decision boundary. Inspect both candidates advanced against the tool's recommendation and candidates rejected after a favorable output. Look for repeated override reasons, inconsistent treatment of similar evidence, and signs that staff rely on a score they do not understand.

Compare group outcomes before and after human review. If a gap grows, examine how reviewers apply the criteria and whether they see the same information. If it narrows, check whether the change holds across relevant jobs and stages.

Candidates also need a route to raise a concern or ask for review. Assign the request to someone with authority to correct the outcome and keep a record of what happened. The site describes a related approach to [appeals for AI-assisted decisions](/blog/how-to-let-customers-appeal-ai-assisted-decisions).

## What should happen when the test finds a gap?

Agree on the response before looking at the results. Name the person who receives a finding, who investigates it, and who can stop the tool. Give that owner access to the relevant evidence without exposing the candidate dataset to the whole hiring team.

Start the investigation at the stage where the difference appears. Check the data and settings, then inspect scoring criteria, candidate experience, and reviewer decisions. Ask the vendor for evidence about the affected feature, including any limits on its own analysis. Record competing explanations and what would distinguish them.

Do not remove a sensitive field from the tool and assume the issue is fixed. Other inputs may still carry similar information, and earlier decisions may shape who reaches the tool. Retest the changed workflow against both the original concern and other relevant groups.

Keep a decision log with the finding, limits, action, owner, and date of review. Involve employment and privacy counsel before deciding what the result means for the organization. If the evidence remains inadequate, the owner should state what would justify continued use or a pause.

## When should we repeat the test?

Repeat the assessment when the vendor changes the model, inputs, or scoring rules. A new job, location, candidate channel, or use of the output can also change the question the test needs to answer. Ask the vendor to give notice of changes and enough detail to judge their effect.

Between formal reviews, watch for missing scores, unusual shifts in selection rates, overrides, and candidate complaints. Set a review schedule that fits the volume of hiring and the risk of the decision. A quiet period with few candidates may leave the owner with too little evidence to draw a conclusion.

Keep each test tied to the version and workflow it examined. When a change occurs, compare the new result with the earlier record, taking account of differences in jobs and candidate pools. The [vendor update review](/blog/how-to-review-ai-vendor-model-updates-after-deployment) sets out how to handle changes after deployment.

Close the loop with the hiring team and the person who owns the tool. Record whether use continues, changes, or stops, and set the next review trigger. Candidates affected by an error need a way to have their individual case considered.
