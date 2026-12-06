---
title: How to label company documents for safe use in AI tools
description: See how to label company documents for safe use in AI tools, with clear handling rules and approved tools.
publishDate: 2026-12-06
updatedDate: 2026-12-06
shortAnswer: How to label company documents for safe use in AI tools starts with mapping existing sensitivity labels to approved tools and permitted tasks. Name an owner for uncertain cases, apply the strictest relevant label to mixed content, and test whether access rules follow the document into the tool. A label alone does not prevent disclosure.
fullAnswer: Company documents are safer to use in AI tools when each label points to a clear handling rule. Start with the labels your staff already use, then decide which approved tools and tasks fit each class. A public brochure and a draft contract should not follow the same path into a chat tool. Check what the tool retains, who can retrieve the material, and what its contract permits before allowing an upload. Give staff a clear route for asking about mixed or unmarked files. Keep the source label on extracts and generated drafts until an owner approves a change. Test the rule with real workflows, including pasted text, shared folders and search tools. Record exceptions with a named approver and an expiry condition. Labels help people make decisions, but access controls, vendor terms and staff checks must carry those decisions through.
keyTakeaways:
  - Map each document label to approved tools and permitted tasks.
  - Apply the strictest relevant label to mixed content and derived drafts.
  - Test access, retention and sharing before allowing a tool to process a class of documents.
  - Give staff a named route for uncertain labels and exceptions.
faq:
  - q: Can staff paste internal documents into an AI chat tool?
    a: Allow it only when the document label, approved task and tool settings permit that use. Check access, retention and vendor terms first. If the label or destination is unclear, staff should ask the document owner rather than paste the text.
  - q: Does removing names make a document safe for any AI tool?
    a: Removing names can reduce exposure, but other details may still identify people or reveal confidential business information. Have the document owner review the edited content and apply the same tool approval rules before upload.
  - q: What label should an AI-generated draft carry?
    a: Start with the strictest relevant label from the material used to create it. The document owner can approve a different label after reviewing the draft, its source material and the intended audience.
category: governance
tags:
  - ai-governance
  - acceptable-use-policy
  - security-review
sources:
  - title: AI Risk Management Framework
    url: https://www.nist.gov/itl/ai-risk-management-framework
    publisher: National Institute of Standards and Technology
    retrieved: '2026-12-06'
  - title: Guidance on AI and data protection
    url: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/
    publisher: Information Commissioner's Office
    retrieved: '2026-12-06'
  - title: OWASP Top 10 for Large Language Model Applications
    url: https://owasp.org/www-project-top-10-for-large-language-model-applications/
    publisher: OWASP Foundation
    retrieved: '2026-12-06'
author: dmitri
relatedResources:
  - ai-governance-starter-kit
---

## Which labels should we use for AI tools?

To decide how to label company documents for safe use in AI tools, start with the labels your business already uses. The existing [data classification](/glossary/data-classification) scheme gives staff a familiar place to make the decision. Add an AI handling rule to each class rather than creating a separate label for every tool.

The table shows a possible starting point. Replace the names and permissions with those in your own policy. The examples are choices for a company to approve, not universal rules.

| Example label | Example material                  | Starting rule for AI use                                                         |
| ------------- | --------------------------------- | -------------------------------------------------------------------------------- |
| Public        | Published product information     | Use in approved tools after checking that the text is current.                   |
| Internal      | Routine staff guidance            | Use only in approved tools with settings cleared for internal material.          |
| Confidential  | Draft contracts or customer plans | Require a specific approved workflow and document owner approval.                |
| Restricted    | Credentials or sensitive records  | Keep out of general chat tools and use only in a specifically approved workflow. |

A label should point to an instruction that staff can follow at the moment of use. If two labels seem plausible, use the stricter one while the owner decides. Keep the label visible in the document and in any place staff select files for an AI task.

## Who decides the label on a document?

Give each document collection a named business owner who can judge its contents and intended audience. That person may delegate the work, but staff need a clear route to a decision. Security and legal teams can help with difficult cases without becoming the owner of every file.

Ask the owner to consider the whole document, including comments, hidden sheets, attachments and linked material. A slide marked for external use may contain speaker notes that were never meant for customers. A clean cover page does not settle the label for everything inside the file.

For an unmarked file, staff should stop before uploading or pasting its contents. They can send the owner a link to the original and describe the proposed task and destination. Avoid sending a copy to a general help channel just to ask for a label.

Record the decision where the file is managed, alongside the owner and any handling restriction. Review the label when the content, audience or agreement governing its use changes. The [AI acceptable use policy](/blog/ai-acceptable-use-policy-for-a-50-person-company) can give staff the route for questions.

## How do we map labels to approved tools?

A document label describes the handling decision, but the tool and task determine whether a particular use is allowed. Keep an approved tool list that names the permitted document classes, users and tasks. Distinguish a private workspace from a public chat account, even when both carry the same product name.

Before approval, check the agreement and actual settings for retention, access, sharing and any use of submitted data to improve the service. Confirm whether the vendor relies on other providers and whether those arrangements meet your requirements. The [vendor data terms checklist](/blog/how-to-negotiate-ai-vendor-data-use-terms) helps frame those checks.

Make the rule specific enough to act on. For example, an approved workspace might allow staff to summarize internal procedures while keeping confidential contracts out. A separate contract review workflow could allow those contracts for a named group, subject to its own access and retention settings.

Treat a new feature or connection as a reason to check the decision again. An approval for typing a prompt does not automatically cover access to a shared drive. The [AI risk guidance](https://www.nist.gov/itl/ai-risk-management-framework) provides a wider setting for assigning and reviewing these decisions.

## What should happen to mixed or edited files?

Apply the strictest relevant label when a file combines material from different classes. A public product sheet attached to a confidential pricing draft should follow the rule for the confidential material. Check the actual contents rather than relying on the file name or folder alone.

An extract can need the same protection as its source, even when it contains only a few lines. Customer names, contract terms or details of an unreleased plan may remain meaningful outside the full document. Copy the label and owner information into the place where the extract is stored.

Removing names can make an extract less sensitive, but it does not settle the decision by itself. Dates, job titles, locations or unusual events can still make a person recognizable. The owner should inspect the edited text and decide whether a lower label is justified for the intended use.

Keep a link to the source when that is safe and useful. If the link would expose the source to a wider audience, keep the record in a restricted location instead. The [data protection guidance](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/) offers context for reviewing material about people.

## How should labels travel into AI workflows?

Put the label where staff and systems can see it before a document reaches a tool. Depending on the storage system, that may mean document metadata, a visible header or a controlled folder. Use more than a file name when names can be changed without review.

Check each route into the tool, not just the upload button. Staff may paste text into a prompt, attach a file, connect a drive or let a search feature retrieve passages. A rule that blocks attachments can still leave another route open.

For connected search, make sure the tool respects the source permissions of the person making the request. Test with an account that should have access and another that should not. Check the answer and any cited passages, not just whether the source file appears in a list.

Labels can be lost when files are exported, copied or converted. Decide whether the workflow should block an unlabelled item or send it for review. Keep a record of failed checks without copying sensitive document contents into a broadly accessible log.

## What label should a generated draft carry?

Treat a generated draft as derived material and start with the strictest relevant label on its inputs. That includes source passages retrieved by a connected tool, not just the text a user typed. A summary of a confidential contract can reveal the contract even when it uses different words.

The person responsible for the draft should check its content and intended audience before sharing it. The review should cover quoted text, inferred details and any links or references that could expose a source. An owner may approve a lower label when the final content and its permitted use support that decision.

Store the draft in a location whose access matches its label. If someone copies it into a different document, carry the handling rule with it. A public announcement prepared from private plans needs review before it moves to a public folder.

Also check where prompts, drafts and chat history remain after the task. Removing a file from a conversation may not settle every retention question. The tool owner should document the settings and deletion process that apply to the approved workspace.

## How do we handle a request outside the rules?

Give staff a way to request an exception before they send the material. The request should name the document, its label, the proposed tool, the task and the people who need access. A link to the controlled source is usually better than attaching the file to the request.

The document owner should decide whether the task needs the original material at all. An approved internal summary, a smaller extract or sample data may meet the need with less exposure. If the original is necessary, the tool owner and the relevant risk teams should review the proposed controls.

Record the approver, the scope, the permitted destination and the condition that ends the exception. Make clear whether it covers a single task or a named workflow. An approval for one contract should not be treated as permission to upload every contract.

If the request is refused, tell the requester what route is available instead. The [exception process](/blog/how-to-handle-exceptions-to-your-ai-usage-policy) can hold the decision and its review. Keep the record separate from the sensitive content whenever possible.

## How do we test whether the rules work?

Choose representative files from each class and trace a real task from source to output. Use test material that resembles the structure of sensitive documents without exposing actual secrets. Include a mixed file, an unlabelled extract and a draft with hidden notes.

Ask a staff member to follow the written rule without coaching. Watch where the label appears, which tool they choose and whether the approval route is clear. Check that an account without access cannot retrieve the material through a connected search or a generated answer.

Test exports and copies as well. A label in document metadata may disappear when content is pasted into a chat window. Where that happens, add a step or control that prevents the unlabelled content from entering an unapproved destination.

Record the result, the owner of any fix and the date for checking it again. Repeat the test when a tool, connection or sharing rule changes. The [security guidance for language model applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/) can inform the cases your team chooses to test.

## What should we do after a wrong upload?

Ask staff to report a suspected wrong upload promptly, without pasting the exposed text into a ticket. Capture the tool, workspace, time, document link and label so the right owners can assess the scope. Preserve the record needed for review while limiting access to it.

The tool owner should check whether sharing can be stopped and whether the item, chat or connected source can be removed. Contact the vendor when the contract or the situation calls for it. Do not promise that deleting a visible message removes every retained copy.

The document owner and response team should assess who could access the material and what further action is needed. Their decision may depend on the content, the destination, the settings and the commitments made to affected parties. Keep those facts with the incident record rather than guessing from the label alone.

After containment, fix the route that made the mistake possible. That might mean changing a default setting, blocking a connection or making the label visible at the point of upload. Use the [incident roles and escalation path](/blog/how-to-assign-roles-and-escalation-paths-for-ai-incidents) to assign the follow-up.
