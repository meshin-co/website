---
title: How to preserve evidence after an AI incident
description: How to preserve evidence after an AI incident using protected copies, access records, and a documented handoff.
publishDate: 2026-12-06
updatedDate: 2026-12-06
shortAnswer: 'How to preserve evidence after an AI incident: secure relevant records, document their origin, and restrict access before routine deletion or changes erase them. Assign a custodian, capture the system and vendor records needed to reconstruct events, and record every transfer. Contain ongoing harm while noting any changes made during response.'
fullAnswer: 'How to preserve evidence after an AI incident: secure relevant records, document their origin, and restrict access before routine deletion or changes erase them. Start with the people containing the incident and ask which records may disappear or change. Protect those records without leaving a harmful system running. Record who collected each item, where it came from, and what happened to it afterward. For an AI workflow, the useful record may include prompts, retrieved material, model and configuration details, tool calls, human approvals, and the actions taken outside the model. A vendor may hold some of that evidence, so send a preservation request through the agreed support or legal channel. Keep sensitive material in a restricted location and make working copies for analysis. Note gaps rather than filling them with guesses. Before releasing a hold or deleting a copy, have the people responsible for the investigation and legal review agree on what can be removed.'
keyTakeaways:
  - Contain ongoing harm while recording changes made during response.
  - Preserve the records needed to connect an AI output to later actions.
  - Track each item's source, custody, access, and known gaps.
  - Ask vendors to preserve relevant records before their normal deletion process removes them.
faq:
  - q: Should we keep an AI system running to preserve evidence?
    a: Contain an active risk first. Ask an authorized responder to capture volatile information if that can be done safely, and record any shutdown or access changes. Do not delay a needed stop merely to collect a more complete record.
  - q: Are screenshots enough to preserve an AI incident?
    a: Screenshots can show what a person saw, but they rarely capture the full sequence of events. Preserve available source records, timestamps, configuration details, and related tool activity as well. Record when a screenshot is the only surviving record.
  - q: What if the AI vendor holds the relevant logs?
    a: Ask the vendor to preserve the relevant records and confirm the scope of its search. Keep the request, replies, export details, and any stated gaps with the incident file. Involve legal and security staff when the request involves sensitive data or disputed access.
category: governance
tags:
  - ai-governance
  - security-review
sources:
  - title: Guide to Integrating Forensic Techniques into Incident Response
    url: https://csrc.nist.gov/pubs/sp/800/86/final
    publisher: National Institute of Standards and Technology
    retrieved: '2026-12-06'
  - title: Guidelines for Evidence Collection and Archiving
    url: https://www.rfc-editor.org/rfc/rfc3227.html
    publisher: RFC Editor
    retrieved: '2026-12-06'
  - title: StopRansomware Guide
    url: https://www.cisa.gov/stopransomware/ransomware-guide
    publisher: Cybersecurity and Infrastructure Security Agency
    retrieved: '2026-12-06'
author: dmitri
relatedResources:
  - ai-governance-starter-kit
---

## What should you secure first after an AI incident?

To decide how to preserve evidence after an AI incident, start with records at risk of change or deletion. Ask the incident lead what is still running, who can reach it, and whether anyone could be harmed by leaving it active. Containment takes priority when a workflow is sending messages, changing records, or exposing data.

An authorized responder can capture transient system state when doing so is safe. Record the collection method and time, then note any steps taken to pause the workflow or cut access. If a safe capture is not possible, record what could not be collected and why. Do not restart a process merely to recreate missing state.

Ask the owners of relevant systems to suspend routine deletion for the records in scope. Include backups and vendor-held material in that request where appropriate. The person directing the response should set the scope with legal and security staff, rather than freezing every record without a reason.

The [incident roles and escalation plan](/blog/how-to-assign-roles-and-escalation-paths-for-ai-incidents) can identify who makes these calls. Write down the actual decisions as they occur, including any disagreement or change of plan.

## Which records can reconstruct what happened?

Follow the path from the triggering request to the eventual effect. Preserve the prompt or input, the response, and any retrieved material that influenced the result. Capture the surrounding conversation or workflow state when it is needed to understand those items. A single excerpt may hide a relevant instruction or earlier correction.

Record the model identifier and version if available, along with the system instructions, settings, and deployed application version. Preserve the configuration that was active at the time, rather than relying on the current version. If the provider uses a changing model alias, keep the alias and any version details the provider can supply.

For a workflow that called other tools, collect the requests, responses, approval records, and resulting changes. Link each step using the request or trace identifiers present in the records. The guide to [tracing AI agent tool calls](/blog/how-to-trace-ai-agent-tool-calls-in-production) can help teams locate those connections.

Keep the record of what a person actually saw or approved as well. An output in a log may differ from the version shown in an interface. Note where records are incomplete, filtered, or unavailable, and avoid treating an absent log entry as proof that an action did not occur.

## How do you capture records without changing the originals?

Agree on a collection method with the system owner before exporting or copying data. Prefer a method that preserves the original record and its useful context. Capture file names, source paths, timestamps, time zones, and relevant access details alongside the content. Record the export tool and settings when they could affect the result.

Where suitable, compute a cryptographic hash for each collected file. A hash is a value derived from the file's contents. Record it at collection and check it when the file moves or is opened for analysis. A matching value helps detect changes to that copy. It does not establish who created the original or whether the original source was trustworthy.

Keep the preserved copy separate from working copies used for searching, annotation, or testing. If a responder must collect from a live system, document the commands or steps used and any changes they may have caused. The [forensic techniques guide](https://csrc.nist.gov/pubs/sp/800/86/final) provides background for planning collection and analysis.

Screenshots can supplement an export when the display matters. Record who captured them and what screen they show. Preserve the underlying record too when it is available and safe to collect.

## Who should hold the evidence and track access?

Name a custodian for the incident file and a backup contact. The custodian should know where each item is stored, who may access it, and who can approve a transfer. Use a restricted location with an access record, rather than a shared folder open to everyone involved in the response.

Keep an evidence register with enough detail to trace each item back to its source. The following fields give the team a practical starting point.

| Field           | What to record                                       |
| --------------- | ---------------------------------------------------- |
| Item and source | A clear label, the originating system, and its owner |
| Collection      | Collector, time, method, and any known limits        |
| Integrity       | The recorded hash, if used, and later check results  |
| Custody         | Storage location, transfers, recipients, and purpose |
| Context         | Related incident, trace, or request identifiers      |

When evidence changes hands, record the transfer even if both people work for the same organization. Include the time, sender, recipient, and reason. Keep access to the register itself restricted if its labels reveal sensitive information.

The [evidence collection and archiving guidance](https://www.rfc-editor.org/rfc/rfc3227.html) offers a basis for planning custody. Adapt the record to the systems involved and the needs of legal or specialist reviewers.

## What should you ask the AI vendor to preserve?

Contact the vendor through the channel in the contract or the established incident process. Describe the relevant service, account, time window, and identifiers without sending more sensitive content than needed. Ask the vendor to preserve matching records and confirm what it can retain or export. Keep a copy of the request and each reply.

Ask about model version details, service logs, configuration changes, and records of tool calls where the vendor controls them. If another provider hosts a connected service, identify who can request its records. The [vendor data use terms](/blog/how-to-negotiate-ai-vendor-data-use-terms) may help the team find the right contacts and access terms.

Request an explanation of any export limits, missing fields, or records the vendor cannot provide. Record when the vendor says it searched and what scope it used. A statement that no record was found should remain distinct from a finding that no event occurred.

If the vendor cannot suspend deletion, ask when the relevant records may be removed and escalate the answer to the incident lead. Legal staff can decide whether a more formal request is appropriate. Do not promise that a vendor can recover data it no longer holds.

## How do you protect sensitive data while keeping useful evidence?

Review the evidence scope with privacy, security, and legal staff. Prompts and retrieved documents may contain personal data, trade secrets, or credentials. Restrict the preserved originals to people with a reason to access them, and use the organization's approved storage and encryption controls.

Give analysts a working copy with access suited to their task. Where a review can proceed with less detail, prepare a redacted copy and record who made it, what was removed, and why. Keep the original protected so an authorized reviewer can check the redaction if needed. Do not quietly replace an original with a cleaned version.

Treat exposed credentials as an active security concern. Coordinate rotation or revocation with the incident lead, and record the change without spreading the secret through notes or chat. A credential value may need special handling if it is relevant to the inquiry. Ask the security and legal owners before copying it into another system.

The [AI chat retention rules](/blog/how-to-set-ai-chat-retention-rules) can inform the normal handling plan. During an incident, check whether a specific preservation request changes what the team should retain or delete.

## How should the investigation use the preserved material?

Give investigators a copy and a description of its source and limits. Keep their notes and derived files separate from the preserved set. When they identify a relevant item, record the path back to the collected file and the steps used to reach the finding. Another reviewer should be able to follow that path without relying on a private conversation.

A replay can help test a theory, but label it as a new test. The model, retrieved content, external tools, or settings may have changed since the incident. A replay that produces a different response does not erase the original record. Preserve the test inputs, settings, results, and the reason for running it.

Keep a timeline that distinguishes observed events from estimates and reports by witnesses. Record each timestamp with its source and time zone. If clocks or records conflict, retain both accounts and explain the conflict rather than forcing a clean sequence.

For incidents involving malicious access or encryption, coordinate evidence work with security responders. The [ransomware response guidance](https://www.cisa.gov/stopransomware/ransomware-guide) covers related response planning. Share findings through the agreed incident channel, with access limited to people who need them.

## When can you release a preservation hold?

Do not end a hold simply because service has resumed or the immediate response has closed. Ask the investigation owner and legal staff whether any inquiry, dispute, or other obligation still requires the material. Include the privacy and records owners when they control the affected data. Record who made the decision and which items it covers.

If only part of the evidence can be released, identify that part in the register. Tell each custodian which copies remain protected and which can return to normal handling. Ask vendors holding material for confirmation of the agreed next step. Keep their replies with the decision record.

Before deletion, check for working copies, exports, and attachments made during the inquiry. Apply the approved disposal process to the copies covered by the decision, and record completion or any exceptions. Avoid retaining a hidden spare copy merely because it might be useful later.

Use the remaining incident record to improve the collection plan. Note missing fields, unclear ownership, and vendor delays, then assign each fix to a named internal owner. Test those changes in an [AI incident tabletop exercise](/blog/how-should-boards-run-an-ai-incident-tabletop-exercise) before the next response.
