import { spawn } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

import { KEYWORD_CHECKS, runKeywordCheck } from './keyword-guard-checks.mjs';
import { proveRecordRefusal } from './lh-record-family.mjs';
import { ORDER_CHECKS, runOrderCheck } from './order-guard-checks.mjs';
import { REPAIR_CHECKS, runRepairCheck } from './repair-guard-checks.mjs';
import { SPECIMENS, assertStandaloneRepo, flatten, proveWithSpecimen } from './mutation-specimens.mjs';
import {
  canonicalHref,
  robotsContent,
  robotsMeta,
  tagArchiveFindings,
  tagArchiveListingFindings,
} from './pagination-markup.mjs';
import { parseEntrySource } from './entry-prose.mjs';
import { invokedDirectly } from './invoked-directly.mjs';
import { isPublished } from '../src/utils/feeds.mjs';
import { PAGE_SIZE } from '../src/utils/paginate.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const SITE = resolve(HERE, '..');
const REPO = resolve(SITE, '..');
const FIXTURES = join(SITE, 'tests', 'guard-mutations', 'fixtures');
const LIVE_POST_TARGET = PAGE_SIZE + 1;
const CHECKS = ['semantic-title', ...Object.keys({ ...REPAIR_CHECKS, ...ORDER_CHECKS, ...KEYWORD_CHECKS })];
const SCOPES = ['category', 'tag'];

export const FAMILIES = [
  {
    id: 'faq-question-length',
    kind: 'build',
    proves: 'build',
    fixture: 'faq-question-too-long.md',
    control: ['faq-question-too-long-control.md'],
    plant: 'src/data/faq',
    tokens: ['question: must be 98 characters or fewer'],
  },
  {
    id: 'og-title-length',
    kind: 'build',
    proves: 'build',
    fixture: 'post-title-too-long.md',
    control: ['post-title-too-long-control.md'],
    plant: 'src/data/post',
    tokens: ['title: must be 98 characters or fewer'],
  },
  {
    id: 'faq-missing-updated-date',
    kind: 'build',
    proves: 'build',
    fixture: 'faq-missing-updated-date.md',
    control: ['faq-missing-updated-date-control.md'],
    plant: 'src/data/faq',
    tokens: ['updatedDate: Required'],
  },
  {
    id: 'post-unknown-tag',
    kind: 'build',
    proves: 'build',
    fixture: 'post-unknown-tag.md',
    control: ['post-unknown-tag-control.md'],
    plant: 'src/data/post',
    tokens: ['tags.0: Invalid option'],
  },
  {
    id: 'content-banned-phrase',
    kind: 'build-then-gate',
    proves: 'gate:content',
    fixture: 'post-banned-phrase.md',
    control: ['post-banned-phrase-control.md'],
    plant: 'src/data/post',
    gate: 'content-gate',
    tokens: ['banned-phrase [leverage]'],
  },
  { id: 'budget-page-cap', kind: 'gate', proves: 'build', gate: 'budget', tokens: ['OVER BUDGET / page'] },
  { id: 'docs-dead-path', kind: 'gate', proves: 'gate:docs', gate: 'docs', tokens: ['dead-path'] },
  { id: 'record-marker-must-be-exact', kind: 'specimen', specimen: 'docsRecord' },
  { id: 'record-marker-never-exempts-the-index', kind: 'specimen', specimen: 'docsIndexMarked' },
  { id: 'record-marker-never-exempts-a-live-doc', kind: 'specimen', specimen: 'docsRecordOutsideCorpus' },
  { id: 'citation-of-an-ignored-file-is-not-held', kind: 'specimen', specimen: 'docsIgnoredPath' },
  { id: 'archived-change-is-still-checked-for-citations', kind: 'specimen', specimen: 'docsArchiveDeadPath' },
  {
    id: 'external-link-rel',
    kind: 'gate',
    proves: 'gate:external',
    gate: 'external',
    tokens: ['is missing nofollow'],
  },
  {
    id: 'jsonld-fail-closed',
    kind: 'gate',
    proves: 'gate:jsonld',
    gate: 'jsonld',
    tokens: ['matches no known jsonld route family'],
  },
  {
    id: 'jsonld-property-completeness',
    kind: 'gate',
    proves: 'gate:jsonld',
    gate: 'jsonld-properties',
    tokens: ['is missing required property logo'],
  },
  {
    id: 'jsonld-breadcrumbs-in-a-second-script',
    kind: 'specimen',
    specimen: 'jsonldBreadcrumbsInASecondScript',
  },
  { id: 'jsonld-node-without-an-id', kind: 'specimen', specimen: 'jsonldNodeWithoutId' },
  { id: 'jsonld-id-declared-twice', kind: 'specimen', specimen: 'jsonldIdDeclaredTwice' },
  { id: 'jsonld-reference-resolves-nowhere', kind: 'specimen', specimen: 'jsonldReferenceResolvesNowhere' },
  { id: 'jsonld-route-without-a-graph', kind: 'specimen', specimen: 'jsonldRouteWithoutAGraph' },
  { id: 'jsonld-gate-that-read-nothing', kind: 'specimen', specimen: 'jsonldGateThatReadNothing' },
  {
    id: 'faq-description-floor',
    kind: 'build',
    proves: 'build',
    fixture: 'faq-description-too-short.md',
    control: ['faq-description-too-short-control.md'],
    plant: 'src/data/faq',
    tokens: ['description: must be 120 characters or more'],
  },
  {
    id: 'resource-license-without-text',
    kind: 'build',
    proves: 'build',
    fixture: 'resource-license-without-text.md',
    control: ['resource-license-without-text-control.md'],
    plant: 'src/data/resource',
    tokens: ['license: needs its text'],
  },
  {
    id: 'resource-license-undeclared',
    kind: 'build',
    proves: 'build',
    fixture: 'resource-license-undeclared.md',
    control: ['resource-license-undeclared-control.md'],
    plant: 'src/data/resource',
    tokens: ['license: Required'],
  },
  {
    id: 'spec-address-duplicated',
    kind: 'build',
    proves: 'build',
    fixture: ['spec-address-duplicated-first.md', 'spec-address-duplicated-second.md'],
    control: ['spec-address-duplicated-first-control.md', 'spec-address-duplicated-second-control.md'],
    plant: 'src/data/spec',
    tokens: [
      'a specification address is held by more than one entry: zz-specimen/1.0 (spec/spec-address-duplicated-first.md, spec/spec-address-duplicated-second.md)',
    ],
  },
  {
    id: 'source-original-must-match-its-stand-in',
    kind: 'build',
    proves: 'build',
    fixture: 'source-original-mismatch.md',
    control: ['source-original-mismatch-control.md'],
    plant: 'src/data/glossary',
    tokens: ['sources.0.original: must be the address that url stands in for'],
  },
  { id: 'semantic-title-pattern', kind: 'pure', proves: 'gate:content', check: 'semantic-title' },
  { id: 'repair-removal-guard-drops-a-takeaway', kind: 'pure', proves: 'repair:entry', check: 'repair-removal' },
  { id: 'repair-scope-check-leaves-the-entry', kind: 'pure', proves: 'repair:entry', check: 'repair-scope' },
  { id: 'route-ledger-hides-a-dropped-route', kind: 'pure', proves: 'repair:entry', check: 'repair-route-ledger' },
  { id: 'repair-attempt-past-the-cap', kind: 'pure', proves: 'repair:entry', check: 'repair-attempt-cap' },
  {
    id: 'order-refusal-falls-back-to-the-ladder',
    kind: 'pure',
    proves: 'pick:topic',
    check: 'order-refusal-is-terminal',
  },
  {
    id: 'autowriter-ordered-claim-contradicts-its-origin',
    kind: 'specimen',
    specimen: 'autowriterOrderedClaimOffItsRules',
  },
  { id: 'keyword-rung-breaks-the-ladder', kind: 'pure', proves: 'pick:topic', check: 'keyword-rung-in-the-ladder' },
  { id: 'keyword-handled-row-without-a-reason', kind: 'specimen', specimen: 'keywordHandledRowWithoutReason' },
  {
    id: 'autowriter-keyword-claim-contradicts-its-origin',
    kind: 'specimen',
    specimen: 'autowriterKeywordClaimOffItsRules',
  },
  { id: 'agents-content-signal', kind: 'specimen', specimen: 'agents' },
  { id: 'agents-openapi-drift', kind: 'specimen', specimen: 'agents-openapi-drift' },
  { id: 'agents-manifest-dangles', kind: 'specimen', specimen: 'agents-manifest-dangles' },
  { id: 'agents-link-header-leaks', kind: 'specimen', specimen: 'agents-link-header-leaks' },
  { id: 'agents-head-link-drifts', kind: 'specimen', specimen: 'agents-head-link-drifts' },
  { id: 'agents-markdown-handler-gone', kind: 'specimen', specimen: 'agents-markdown-handler-gone' },
  { id: 'agents-llms-summary-without-an-h1', kind: 'specimen', specimen: 'agentsLlmsWithoutAnH1' },
  { id: 'agents-llms-summary-under-the-floor', kind: 'specimen', specimen: 'agentsLlmsUnderTheFloor' },
  { id: 'agents-llms-summary-with-only-a-bare-url', kind: 'specimen', specimen: 'agentsLlmsWithOnlyABareUrl' },
  { id: 'agents-catalog-fails-the-ard-validator', kind: 'specimen', specimen: 'agentsCatalogFailsTheArdValidator' },
  { id: 'agents-spec-page-digest-drifts', kind: 'specimen', specimen: 'agentsSpecPageDigestDrifts' },
  { id: 'agents-spec-served-file-drifts', kind: 'specimen', specimen: 'agentsSpecServedFileDrifts' },
  { id: 'agents-spec-sidecar-digest-drifts', kind: 'specimen', specimen: 'agentsSpecSidecarDigestDrifts' },
  { id: 'agents-spec-artefact-unlisted', kind: 'specimen', specimen: 'agentsSpecArtefactUnlisted' },
  { id: 'agents-spec-mirror-layout-moves', kind: 'specimen', specimen: 'agentsSpecMirrorLayoutMoves' },
  { id: 'machine-feed-coverage', kind: 'specimen', specimen: 'machine' },
  { id: 'canonical-names-a-built-file', kind: 'specimen', specimen: 'canonical' },
  { id: 'gate-wiring-removed-from-ci', kind: 'specimen', specimen: 'wiringRemoved' },
  { id: 'harness-gate-waived-by-a-sentence', kind: 'specimen', specimen: 'gateWaivedByProse' },
  { id: 'pending-specimen-names-a-missing-change', kind: 'specimen', specimen: 'pendingUnknownChange' },
  { id: 'pending-specimen-names-an-archived-change', kind: 'specimen', specimen: 'pendingChangeArchived' },
  { id: 'brand-literal-typed-into-a-module', kind: 'specimen', specimen: 'brand' },
  { id: 'paid-service-shipped-on-a-route', kind: 'specimen', specimen: 'paid' },
  { id: 'analytics-copy-disagrees-with-the-shipped-beacon', kind: 'specimen', specimen: 'paid-claim' },
  { id: 'third-party-script-loaded-from-a-markup-tag', kind: 'specimen', specimen: 'paid-blocking' },
  { id: 'editorial-row-without-a-disposition', kind: 'specimen', specimen: 'editorialRowUnreviewed' },
  { id: 'numbered-archive-route-with-a-hand-written-sentence', kind: 'specimen', specimen: 'numberedRouteHandWritten' },
  { id: 'pagination-wording-edited-without-a-re-read', kind: 'specimen', specimen: 'paginationWordingEdited' },
  { id: 'route-removed-without-an-explanation', kind: 'specimen', specimen: 'routesShrink' },
  { id: 'html-duplicate-id', kind: 'specimen', specimen: 'html' },
  { id: 'link-to-a-missing-route', kind: 'specimen', specimen: 'links' },
  { id: 'malformed-outbound-address', kind: 'specimen', specimen: 'linksMalformed' },
  { id: 'link-rot-register-hand-edited', kind: 'specimen', specimen: 'linksRegisterHandEdited' },
  { id: 'route-nothing-links-to', kind: 'specimen', specimen: 'orphans' },
  { id: 'chrome-only-route', kind: 'specimen', specimen: 'chromeOnly' },
  { id: 'related-block-drops-the-successor', kind: 'specimen', specimen: 'relatedBlockDropsTheSuccessor' },
  { id: 'related-block-ring-keeps-noindex-posts', kind: 'specimen', specimen: 'relatedBlockRingKeepsNoindexPosts' },
  { id: 'related-pages-share-one-category', kind: 'specimen', specimen: 'relatedPagesShareOneCategory' },
  { id: 'template-without-booking-cta', kind: 'specimen', specimen: 'bookingCta' },
  { id: 'static-page-dates-disagree', kind: 'specimen', specimen: 'dates' },
  { id: 'static-page-lastmod-is-a-clock', kind: 'specimen', specimen: 'datesCollapse' },
  { id: 'search-index-grows-with-corpus', kind: 'specimen', specimen: 'search' },
  { id: 'skill-names-a-missing-script', kind: 'specimen', specimen: 'skills' },
  { id: 'generated-report-without-provenance', kind: 'specimen', specimen: 'evidence' },
  { id: 'report-revision-that-is-not-a-commit', kind: 'specimen', specimen: 'evidenceRevisionNotACommit' },
  { id: 'report-prose-provenance-off-the-allow-list', kind: 'specimen', specimen: 'evidenceProseOffAllowList' },
  { id: 'committed-report-that-says-fail', kind: 'specimen', specimen: 'evidenceFailingReport' },
  { id: 'demand-report-older-than-35-days', kind: 'specimen', specimen: 'demandReportStale' },
  { id: 'core-prompt-without-a-demand-row', kind: 'specimen', specimen: 'demandPromptWithoutRow' },
  { id: 'document-claims-a-win-the-data-lacks', kind: 'specimen', specimen: 'demandClaimOutrunsData' },
  { id: 'keyword-report-older-than-35-days', kind: 'specimen', specimen: 'keywordReportStale' },
  { id: 'keyword-report-without-a-phrase-table', kind: 'specimen', specimen: 'keywordReportWithoutPhraseTable' },
  {
    id: 'keyword-phrase-carried-past-the-cache-window',
    kind: 'specimen',
    specimen: 'keywordPhraseCarriedPastWindow',
  },
  { id: 'keyword-phrase-dropped-without-a-name', kind: 'specimen', specimen: 'keywordPhraseDropped' },
  { id: 'spec-requirement-without-a-scenario', kind: 'specimen', specimen: 'specScenarioMissing' },
  { id: 'spec-validator-that-checked-nothing', kind: 'specimen', specimen: 'specValidatorSawNothing' },
  { id: 'spec-the-validator-never-reads', kind: 'specimen', specimen: 'specHiddenFromValidator' },
  { id: 'spec-requirement-renamed-behind-the-census', kind: 'specimen', specimen: 'specRequirementRenamed' },
  { id: 'spec-deleted-but-left-in-the-census', kind: 'specimen', specimen: 'specCapabilityDeleted' },
  { id: 'spec-index-edited-by-hand', kind: 'specimen', specimen: 'specIndexHandEdited' },
  { id: 'spec-citing-a-locked-row-that-does-not-exist', kind: 'specimen', specimen: 'specLockedRowMissing' },
  { id: 'change-named-without-a-number', kind: 'specimen', specimen: 'changeWithoutNumber' },
  { id: 'change-numbered-below-ten', kind: 'specimen', specimen: 'changeBelowTen' },
  { id: 'change-number-already-taken', kind: 'specimen', specimen: 'changeNumberTaken' },
  { id: 'change-without-a-task-list', kind: 'specimen', specimen: 'changeWithoutTasks' },
  { id: 'active-change-that-skips-spec-validation', kind: 'specimen', specimen: 'changeSkippingSpecs' },
  { id: 'two-changes-in-flight-at-once', kind: 'specimen', specimen: 'changesInFlight' },
  { id: 'change-parked-on-a-sentence', kind: 'specimen', specimen: 'changeParkedWithoutAGapRow' },
  {
    id: 'change-parked-on-a-gap-row-that-does-not-exist',
    kind: 'specimen',
    specimen: 'changeParkedOnAGapRowThatDoesNotExist',
  },
  { id: 'change-owing-a-calibration-gate', kind: 'specimen', specimen: 'changeOwingCalibration' },
  { id: 'autowriter-ledger-off-its-schema', kind: 'specimen', specimen: 'autowriterLedgerOffSchema' },
  { id: 'autowriter-record-filed-outside-its-month', kind: 'specimen', specimen: 'autowriterRecordMisfiled' },
  { id: 'autowriter-attempts-over-the-cap', kind: 'specimen', specimen: 'autowriterAttemptsOverCap' },
  { id: 'autowriter-claim-title-already-published', kind: 'specimen', specimen: 'autowriterClaimTitleCollides' },
  { id: 'autowriter-escalation-delivery-failed', kind: 'specimen', specimen: 'autowriterEscalationFailed' },
  { id: 'autowriter-escalation-with-no-receipt', kind: 'specimen', specimen: 'autowriterEscalationUnreceipted' },
  { id: 'autowriter-job-outside-the-aggregate', kind: 'specimen', specimen: 'autowriterJobOutsideAggregate' },
  { id: 'autowriter-aggregate-that-skips-on-failure', kind: 'specimen', specimen: 'autowriterAggregateSkippable' },
  { id: 'autowriter-aggregate-name-shared-with-push', kind: 'specimen', specimen: 'autowriterAggregateNameShadowed' },
  { id: 'autowriter-push-made-with-the-default-token', kind: 'specimen', specimen: 'autowriterPushWithDefaultToken' },
  {
    id: 'autowriter-state-committed-without-checkout',
    kind: 'specimen',
    specimen: 'autowriterStateCommittedWithoutCheckout',
  },
  {
    id: 'autowriter-classifier-judges-the-last-push',
    kind: 'specimen',
    specimen: 'autowriterClassifierJudgesLastPush',
  },
  { id: 'autowriter-generation-record-off-its-schema', kind: 'specimen', specimen: 'autowriterGenerationOffSchema' },
  { id: 'autowriter-generation-record-without-a-band', kind: 'specimen', specimen: 'autowriterGenerationWithoutBand' },
  { id: 'autowriter-fact-without-a-claim-row', kind: 'specimen', specimen: 'autowriterFactWithoutClaimRow' },
  { id: 'autowriter-prose-off-the-sentence-band', kind: 'specimen', specimen: 'autowriterProseOffTheBand' },
  { id: 'autowriter-sentence-band-record-stale', kind: 'specimen', specimen: 'autowriterBandRecordStale' },
  { id: 'autowriter-record-measurement-forged', kind: 'specimen', specimen: 'autowriterBandMeasurementForged' },
  { id: 'autowriter-sentence-band-corpus-drifted', kind: 'specimen', specimen: 'autowriterBandRecordCorpusDrifted' },
  {
    id: 'autowriter-sentence-band-distribution-drifted',
    kind: 'specimen',
    specimen: 'autowriterBandRecordDistributionDrifted',
  },
  { id: 'autowriter-spend-report-stale', kind: 'specimen', specimen: 'autowriterSpendReportStale' },
  { id: 'autowriter-spend-report-edited-by-hand', kind: 'specimen', specimen: 'autowriterSpendReportEdited' },
  { id: 'autowriter-spend-report-deleted', kind: 'specimen', specimen: 'autowriterSpendReportDeleted' },
  {
    id: 'autowriter-spend-report-without-its-instant',
    kind: 'specimen',
    specimen: 'autowriterSpendReportUnstamped',
  },
  { id: 'autowriter-commit-moves-the-sentence-band', kind: 'specimen', specimen: 'autowriterCommitMovesTheBand' },
  { id: 'autowriter-commit-moves-the-entry-length', kind: 'specimen', specimen: 'autowriterCommitMovesTheEntryLength' },
  {
    id: 'autowriter-commit-removes-a-generation-record',
    kind: 'specimen',
    specimen: 'autowriterCommitRemovesAGenerationRecord',
  },
  {
    id: 'autowriter-generated-entry-under-the-length-floor',
    kind: 'specimen',
    specimen: 'autowriterGeneratedEntryUnderTheFloor',
  },
  { id: 'autowriter-entry-length-record-stale', kind: 'specimen', specimen: 'autowriterLengthRecordStale' },
  { id: 'autowriter-entry-length-corpus-drifted', kind: 'specimen', specimen: 'autowriterLengthRecordCorpusDrifted' },
  {
    id: 'autowriter-entry-length-record-fed-by-the-entry',
    kind: 'specimen',
    specimen: 'autowriterLengthRecordFedByTheEntry',
  },
  {
    id: 'autowriter-commit-writes-the-lighthouse-record',
    kind: 'specimen',
    specimen: 'autowriterCommitWritesLighthouseRecord',
  },
  {
    id: 'autowriter-commit-writes-a-lighthouse-stamp',
    kind: 'specimen',
    specimen: 'autowriterCommitWritesLighthouseStamp',
  },
  {
    id: 'autowriter-commit-writes-a-lighthouse-report',
    kind: 'specimen',
    specimen: 'autowriterCommitWritesLighthouseReport',
  },
  {
    id: 'autowriter-commit-writes-a-state-record',
    kind: 'specimen',
    specimen: 'autowriterCommitWritesStateRecord',
  },
  { id: 'autowriter-commit-seals-dispositions', kind: 'specimen', specimen: 'autowriterCommitSealsDispositions' },
  { id: 'autowriter-commit-an-unregistered-path', kind: 'specimen', specimen: 'autowriterCommitAnUnregisteredPath' },
  { id: 'autowriter-commit-reuses-a-forgiven-path', kind: 'specimen', specimen: 'autowriterCommitReusesAForgivenPath' },
  {
    id: 'autowriter-excepted-commit-touches-a-third-path',
    kind: 'specimen',
    specimen: 'autowriterExceptedCommitTouchesAThirdPath',
  },
  {
    id: 'autowriter-merged-ledger-without-its-measurement-debt',
    kind: 'specimen',
    specimen: 'autowriterMeasurementDebtMissing',
  },
  { id: 'autowriter-claim-origin-contradicts-its-fields', kind: 'specimen', specimen: 'autowriterClaimOriginMismatch' },
  {
    id: 'autowriter-generation-record-origin-contradicts-its-claim',
    kind: 'specimen',
    specimen: 'autowriterGenerationOriginMismatch',
  },
  { id: 'registers-block-drifted', kind: 'specimen', specimen: 'registers' },
  { id: 'axe-violation-in-a-real-browser', kind: 'specimen', specimen: 'visualAxe', slow: true },
  { id: 'layout-regression-on-the-frozen-corpus', kind: 'specimen', specimen: 'visualLayoutRegression', slow: true },
  { id: 'controlled-word-on-a-page', kind: 'specimen', specimen: 'humanControlledWord' },
  { id: 'sentence-one-word-over-the-length-ceiling', kind: 'specimen', specimen: 'humanSentenceOverCeiling' },
  { id: 'long-sentences-one-over-the-share-limit', kind: 'specimen', specimen: 'humanLongSentencesOverShare' },
  { id: 'long-sentences-one-over-the-cap-on-a-long-page', kind: 'specimen', specimen: 'humanLongSentencesOverCap' },
  { id: 'lighthouse-shard-unlabelled-image', kind: 'specimen', specimen: 'lighthouseShard', slow: true },
  { id: 'lighthouse-both-factors-unlabelled-image', kind: 'specimen', specimen: 'lighthouseBothFactors', slow: true },
  { id: 'noindex-page-cannot-waive-its-seo', kind: 'specimen', specimen: 'lighthouseSelfWaivingNoindex', slow: true },
  { id: 'lighthouse-record-of-a-tree-the-run-never-measured', kind: 'lh-record', proves: 'lh:record' },
  {
    id: 'press-warns-of-a-tree-no-lighthouse-run-measured',
    kind: 'specimen',
    specimen: 'pressWarnsOfUnmeasuredTree',
  },
  { id: 'unattended-process-cannot-seal-dispositions', kind: 'specimen', specimen: 'unattendedSealsDispositions' },
  {
    id: 'unattended-process-cannot-write-the-lighthouse-record',
    kind: 'specimen',
    specimen: 'unattendedWritesLighthouseRecord',
  },
  {
    id: 'unattended-process-cannot-run-the-lighthouse-gate',
    kind: 'specimen',
    specimen: 'unattendedRunsTheLighthouseGate',
  },
  { id: 'engine-config-loses-a-required-value', kind: 'specimen', specimen: 'engineConfigValueRemoved' },
  { id: 'engine-loses-an-anchor-file-it-reads', kind: 'specimen', specimen: 'engineAnchorFileRemoved' },
  { id: 'ci-classifier-reexpressed-as-a-shell-case', kind: 'specimen', specimen: 'engineClassifierReexpressed' },
  { id: 'write-schedule-hand-edited', kind: 'specimen', specimen: 'scheduleCronHandEdited' },
  { id: 'write-schedule-catch-up-hand-written', kind: 'specimen', specimen: 'scheduleCatchUpHandWritten' },
  { id: 'write-schedule-catch-up-removed', kind: 'specimen', specimen: 'scheduleCatchUpRemoved' },
  { id: 'tracked-file-fits-no-partition-rule', kind: 'specimen', specimen: 'partitionFileFitsNoRule' },
  { id: 'anchor-file-nothing-in-the-engine-serves', kind: 'specimen', specimen: 'partitionAnchorUnserved' },
  { id: 'engine-file-names-the-site-past-the-ceiling', kind: 'specimen', specimen: 'partitionSiteBound' },
  {
    id: 'document-an-engine-skill-names-is-left-out-of-the-export',
    kind: 'specimen',
    specimen: 'partitionSkillNamedDocumentTravels',
  },
  {
    id: 'document-a-site-marked-skill-names-is-carried-into-the-export',
    kind: 'specimen',
    specimen: 'partitionMarkedSkillNamedDocumentStays',
  },
  {
    id: 'owner-name-word-the-engine-uses-everywhere-becomes-an-identity-term',
    kind: 'specimen',
    specimen: 'partitionOwnerWordIsVocabulary',
  },
  { id: 'export-no-longer-builds', kind: 'specimen', specimen: 'exportBuildBroken' },
  { id: 'interview-stops-naming-a-config-value', kind: 'specimen', specimen: 'interviewConfigValueDropped' },
  { id: 'interview-stops-naming-a-workflow-secret', kind: 'specimen', specimen: 'interviewWorkflowSecretDropped' },
  { id: 'interview-reuses-a-question-id', kind: 'specimen', specimen: 'interviewReusesAQuestionId' },
  { id: 'pagination-page-2', kind: 'pagination', proves: 'build', fixture: 'live-post.md', slow: true },
  {
    id: 'category-pagination-page-2',
    kind: 'pagination',
    proves: 'build',
    fixture: 'live-post.md',
    scope: 'category',
    slow: true,
  },
  {
    id: 'tag-pagination-page-2',
    kind: 'pagination',
    proves: 'build',
    fixture: 'live-post.md',
    scope: 'tag',
    slow: true,
  },
  { id: 'machine-llms-loses-noindex', kind: 'specimen', specimen: 'machineLlmsLosesNoindex' },
  { id: 'machine-file-unreferenced', kind: 'specimen', specimen: 'machineFileUnreferenced' },
  { id: 'machine-llms-over-budget', kind: 'specimen', specimen: 'machineLlmsOverBudget' },
  { id: 'machine-llms-inlines-entries', kind: 'specimen', specimen: 'machineLlmsInlinesEntries' },
  { id: 'machine-llms-count-drifts', kind: 'specimen', specimen: 'machineLlmsCountDrifts' },
  { id: 'machine-llms-orphan-shard', kind: 'specimen', specimen: 'machineLlmsOrphanShard' },
  { id: 'machine-llms-shard-over-budget', kind: 'specimen', specimen: 'machineLlmsShardOverBudget' },
  { id: 'machine-llms-full-over-budget', kind: 'specimen', specimen: 'machineLlmsFullOverBudget' },
  { id: 'machine-llms-full-inlines-entries', kind: 'specimen', specimen: 'machineLlmsFullInlinesEntries' },
  { id: 'machine-llms-shard-omits-entry', kind: 'specimen', specimen: 'machineLlmsShardOmitsEntry' },
  { id: 'machine-llms-index-carries-entry', kind: 'specimen', specimen: 'machineLlmsIndexCarriesEntry' },
  { id: 'machine-llms-full-count-drifts', kind: 'specimen', specimen: 'machineLlmsFullCountDrifts' },
  { id: 'machine-feed-over-window', kind: 'specimen', specimen: 'machineFeedOverWindow' },
  { id: 'machine-feed-over-budget', kind: 'specimen', specimen: 'machineFeedOverBudget' },
  { id: 'llms-drops-the-id-tie-break', kind: 'specimen', specimen: 'llmsDropsTheIdTieBreak' },
  { id: 'llms-appends-a-timestamp', kind: 'specimen', specimen: 'llmsAppendsATimestamp' },
  { id: 'empty-collection-hub-is-indexable', kind: 'specimen', specimen: 'emptyCollectionIndexable' },
  { id: 'empty-collection-mirror-ships', kind: 'specimen', specimen: 'emptyCollectionMirrorShips' },
  { id: 'empty-collection-is-listed-in-a-machine-output', kind: 'specimen', specimen: 'emptyCollectionListed' },
  { id: 'parity-static-page-loses-its-sidecar', kind: 'specimen', specimen: 'parityStaticPageLosesItsSidecar' },
  { id: 'parity-static-page-leaves-the-sitemap', kind: 'specimen', specimen: 'parityStaticPageLeavesTheSitemap' },
  { id: 'parity-entry-loses-its-social-card', kind: 'specimen', specimen: 'parityEntryLosesItsSocialCard' },
  { id: 'parity-entry-leaves-its-collection-feed', kind: 'specimen', specimen: 'parityEntryLeavesItsCollectionFeed' },
  { id: 'parity-entry-loses-its-search-entry', kind: 'specimen', specimen: 'parityEntryLosesItsSearchEntry' },
  { id: 'parity-entry-loses-its-markdown-link', kind: 'specimen', specimen: 'parityEntryLosesItsMarkdownLink' },
  { id: 'parity-entry-leaves-its-llms-shards', kind: 'specimen', specimen: 'parityEntryLeavesItsLlmsShards' },
];

const KINDS = ['build', 'build-then-gate', 'gate', 'pure', 'pagination', 'specimen', 'lh-record'];
const PLANTING_KINDS = ['build', 'build-then-gate'];
const REQUIREMENTS = {
  build: ['proves', 'fixture', 'plant', 'tokens', 'control'],
  'build-then-gate': ['proves', 'fixture', 'plant', 'tokens', 'gate', 'control'],
  gate: ['proves', 'gate', 'tokens'],
  pure: ['proves', 'check'],
  pagination: ['proves', 'fixture'],
  specimen: ['specimen'],
  'lh-record': ['proves'],
};

export const provesOf = (entry) => (entry.kind === 'specimen' ? SPECIMENS[entry.specimen]?.gate : entry.proves);

export function unprovenGates(scripts, families, pending) {
  const proven = new Set(families.map(provesOf));
  const waiting = new Set(pending.map((entry) => entry.gate));
  return Object.keys(scripts)
    .filter((name) => name.startsWith('gate:'))
    .filter((gate) => !proven.has(gate) && !waiting.has(gate))
    .sort();
}

export function stalePending(scripts, families, pending) {
  const proven = new Set(families.map(provesOf));
  return pending
    .filter((entry) => !(entry.gate in scripts) || proven.has(entry.gate))
    .map((entry) => entry.gate)
    .sort();
}

const isName = (value) => typeof value === 'string' && value.length > 0;
const isNameList = (value) => Array.isArray(value) && value.length > 0 && value.every(isName);

const invalid = (field, value, kind) => {
  if (field === 'tokens' || field === 'control') return !isNameList(value);
  if (field === 'fixture' && PLANTING_KINDS.includes(kind)) return !isName(value) && !isNameList(value);
  return !isName(value);
};

export function manifestFamilies(manifest) {
  if (!Array.isArray(manifest) || manifest.length === 0) throw new Error('mutation smoke: empty family manifest');
  const seen = new Set();
  return manifest.map((entry) => {
    const id = entry?.id;
    if (typeof id !== 'string' || id.length === 0) throw new Error('mutation smoke: family without an id');
    if (seen.has(id)) throw new Error(`mutation smoke: duplicate family id ${id}`);
    seen.add(id);
    if (!KINDS.includes(entry.kind)) throw new Error(`mutation smoke: family ${id} has unknown kind ${entry.kind}`);
    for (const field of REQUIREMENTS[entry.kind]) {
      if (invalid(field, entry[field], entry.kind))
        throw new Error(`mutation smoke: family ${id} (${entry.kind}) is missing ${field}`);
    }
    if (entry.kind in GATE_TABLES && !Object.hasOwn(GATE_TABLES[entry.kind], entry.gate))
      throw new Error(`mutation smoke: family ${id} has unknown gate ${entry.gate}`);
    if ('check' in entry && !CHECKS.includes(entry.check))
      throw new Error(`mutation smoke: family ${id} has unknown check ${entry.check}`);
    if ('scope' in entry && !SCOPES.includes(entry.scope))
      throw new Error(`mutation smoke: family ${id} has unknown scope ${entry.scope}`);
    if (entry.kind === 'specimen' && !Object.hasOwn(SPECIMENS, entry.specimen))
      throw new Error(`mutation smoke: family ${id} has unknown specimen ${entry.specimen}`);
    return { ...entry };
  });
}

export function expectedFailure(run, tokens) {
  if (!Number.isInteger(run.code) || run.code === 0) return { ok: false, reason: 'guard exited zero' };
  const flattened = flatten(run.output);
  for (const token of tokens) {
    if (!flattened.includes(token)) {
      return { ok: false, reason: `output did not name "${token}": ...${flattened.slice(-300)}` };
    }
  }
  return { ok: true, reason: `non-zero exit naming ${tokens.map((token) => `"${token}"`).join(' ')}` };
}

export function parseArgs(argv) {
  for (const arg of argv) {
    if (arg !== '--fast') throw new Error(`mutation smoke: unknown flag ${arg}`);
  }
  return { fast: argv.includes('--fast') };
}

function run(command, args, cwd) {
  return new Promise((resolveRun) => {
    const child = spawn(command, args, { cwd, env: process.env });
    let output = '';
    const collect = (chunk) => {
      output += chunk;
    };
    child.stdout.on('data', collect);
    child.stderr.on('data', collect);
    child.on('error', (error) => resolveRun({ code: -1, output: `${output}\n${error.message}` }));
    child.on('close', (code) => resolveRun({ code: code ?? null, output }));
  });
}

const build = (cwd) => run('npm', ['run', 'build'], cwd);

const pristineDist = (work) => `${join(work, 'pristine-dist')}/`;
const snapshotDist = (copySite, work) =>
  run('rsync', ['-a', '--delete', `${join(copySite, 'dist')}/`, pristineDist(work)]);
const restoreDist = (copySite, work) =>
  run('rsync', ['-a', '--delete', pristineDist(work), `${join(copySite, 'dist')}/`]);

const tail = (output) => flatten(output).slice(-300);

function compliantProblem(guard, compliant, tokens) {
  if (compliant.code !== 0) return `${guard} was red on compliant input: ${tail(compliant.output)}`;
  const carried = tokens.find((token) => flatten(compliant.output).includes(token));
  if (carried === undefined) return null;
  return `${guard} already prints "${carried}" on compliant input, so the token proves nothing`;
}

async function proveRefusal({ guard, compliant, planted, tokens }) {
  const problem = compliantProblem(guard, compliant, tokens);
  if (problem !== null) return { ok: false, reason: problem };
  const verdict = expectedFailure(await planted(), tokens);
  return verdict.ok ? { ...verdict, reason: `${verdict.reason}, green on compliant input` } : verdict;
}

const fixturesOf = (value) => [value].flat();
const copiesOf = (copySite, entry, names) => names.map((name) => ({ name, target: join(copySite, entry.plant, name) }));
const plantedCopies = (copySite, entry) => copiesOf(copySite, entry, fixturesOf(entry.fixture));

async function withCopies(copies, action) {
  try {
    for (const { name, target } of copies) await copyFile(join(FIXTURES, name), target);
    return await action();
  } finally {
    await Promise.all(copies.map(({ target }) => rm(target, { force: true })));
  }
}

const runScript = (copySite, script, args) => run('node', [`scripts/${script}`, ...args], copySite);

const GATE_RUNS = {
  external: {
    script: 'run-external-links.mjs',
    real: ['dist'],
    scene: async (work) => {
      const dist = join(work, 'external-dist');
      await mkdir(dist, { recursive: true });
      await writeFile(
        join(dist, 'index.html'),
        '<!doctype html><html><body><a href="https://iso.org/standard/42001" rel="noopener">ISO</a></body></html>'
      );
      return [dist];
    },
  },
  docs: {
    script: 'run-docs-gate.mjs',
    real: ['..'],
    scene: async (work) => {
      const repo = join(work, 'docs-repo');
      await mkdir(join(repo, 'docs/plan/reference'), { recursive: true });
      await mkdir(join(repo, 'site/.agents/skills'), { recursive: true });
      await writeFile(
        join(repo, 'AGENTS.md'),
        'The build reads `docs/this-file-does-not-exist.md` before anything else.\n'
      );
      await writeFile(join(repo, 'docs/plan/reference/locked-decisions.md'), '| L1 | Row | Decision |\n');
      await writeFile(join(repo, 'site/package.json'), `${JSON.stringify({ scripts: {} }, null, 2)}\n`);
      return [repo];
    },
  },
  budget: {
    script: 'gate.mjs',
    real: ['dist', 'budgets.json'],
    scene: async (work) => {
      const dist = join(work, 'budget-dist');
      await mkdir(dist, { recursive: true });
      await writeFile(
        join(dist, 'index.html'),
        '<!doctype html><html><head></head><body>mutation smoke budget specimen</body></html>'
      );
      const budgets = join(work, 'budgets.json');
      await writeFile(budgets, `${JSON.stringify({ js: 10240, css: 20480, page: 1 }, null, 2)}\n`);
      return [dist, budgets];
    },
  },
  'jsonld-properties': {
    script: 'jsonld-gate.mjs',
    real: ['dist'],
    scene: async (work) => {
      const dist = join(work, 'jsonld-properties-dist');
      await mkdir(dist, { recursive: true });
      const graph = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            '@id': 'https://example.com/#org',
            name: 'Test',
            url: 'https://example.com/',
            sameAs: [],
            contactPoint: {},
          },
          {
            '@type': 'Person',
            '@id': 'https://example.com/#person',
            name: 'Test',
            jobTitle: 'x',
            url: 'https://example.com/about',
            sameAs: [],
            knowsAbout: [],
          },
          {
            '@type': 'WebSite',
            '@id': 'https://example.com/#website',
            url: 'https://example.com/',
            name: 'Test',
            publisher: {},
            potentialAction: {},
          },
        ],
      };
      await writeFile(
        join(dist, 'index.html'),
        `<!doctype html><html><head><script type="application/ld+json">${JSON.stringify(graph)}</script></head><body>x</body></html>`
      );
      return [dist];
    },
  },
  jsonld: {
    script: 'jsonld-gate.mjs',
    real: ['dist'],
    scene: async (work) => {
      const dist = join(work, 'jsonld-dist');
      await mkdir(dist, { recursive: true });
      await writeFile(join(dist, 'unknown-route.html'), '<!doctype html><html><head></head><body>x</body></html>');
      return [dist];
    },
  },
};

const BUILT_GATES = { 'content-gate': { script: 'content-gate.mjs', real: ['dist'] } };
const GATE_TABLES = { gate: GATE_RUNS, 'build-then-gate': BUILT_GATES };

const runBuildFamily = (copySite, entry, baseline) =>
  proveRefusal({
    guard: 'the build',
    compliant: baseline,
    tokens: entry.tokens,
    planted: () => withCopies(plantedCopies(copySite, entry), () => build(copySite)),
  });

async function runBuildThenGateFamily(copySite, entry, work) {
  const { script, real } = BUILT_GATES[entry.gate];
  await restoreDist(copySite, work);
  const gate = () => runScript(copySite, script, real);
  return proveRefusal({
    guard: `scripts/${script}`,
    compliant: await gate(),
    tokens: entry.tokens,
    planted: () =>
      withCopies(plantedCopies(copySite, entry), async () => {
        const built = await build(copySite);
        if (built.code === 0) return gate();
        return { code: 1, output: `planted specimen failed the build itself: ${built.output.slice(-400)}` };
      }),
  });
}

async function runGateFamily(copySite, entry, work) {
  const { script, real, scene } = GATE_RUNS[entry.gate];
  await restoreDist(copySite, work);
  return proveRefusal({
    guard: `scripts/${script}`,
    compliant: await runScript(copySite, script, real),
    tokens: entry.tokens,
    planted: async () => runScript(copySite, script, await scene(work)),
  });
}

async function runPureFamily(copySite) {
  const { titleFindings } = await import(pathToFileURL(join(copySite, 'scripts/semantic-core.mjs')).href);
  const failing = titleFindings([{ route: '/blog', title: 'Writing' }]);
  const { brandFromDisk, titleSuffix } = await import(pathToFileURL(join(copySite, 'src/utils/brand.mjs')).href);
  const suffix = titleSuffix(brandFromDisk(join(copySite, 'src/config.yaml')));
  const passing = titleFindings([{ route: '/blog', title: `Writing${suffix}` }]);
  if (!failing.some((finding) => finding.rule === 'title-suffix'))
    return { ok: false, reason: 'titleFindings stayed green on a wrong-suffix title' };
  if (passing.length > 0) return { ok: false, reason: `titleFindings flagged a compliant title: ${passing[0].rule}` };
  return { ok: true, reason: 'title-suffix finding on wrong suffix, none on compliant title' };
}

async function paginationArtifacts(copySite) {
  const page2Html = await readFile(join(copySite, 'dist/blog/page/2.html'), 'utf8').catch(() => null);
  if (page2Html === null) throw new Error('dist/blog/page/2.html was not built');
  const robots = robotsMeta(page2Html);
  if (!/noindex/.test(robots) || !/follow/.test(robots))
    throw new Error(`page 2 robots is not noindex, follow: ${robots}`);
  if (!canonicalHref(page2Html).endsWith('/blog/page/2'))
    throw new Error(`page 2 canonical is not self: ${canonicalHref(page2Html)}`);
  const blogHtml = await readFile(join(copySite, 'dist/blog.html'), 'utf8');
  if (/noindex/.test(robotsMeta(blogHtml))) throw new Error('page 1 carries noindex');
  if (!/\/blog$/.test(canonicalHref(blogHtml)))
    throw new Error(`page 1 canonical is not the bare route: ${canonicalHref(blogHtml)}`);
  const sitemap = await readFile(join(copySite, 'dist/sitemap-0.xml'), 'utf8');
  if (sitemap.includes('/blog/page/')) throw new Error('sitemap lists a paginated route');
  if (!/<loc>[^<]*\/blog<\/loc>/.test(sitemap)) throw new Error('sitemap omits /blog');
  return { robots, canonical: canonicalHref(page2Html) };
}

async function livePostCount(copySite) {
  const dir = join(copySite, 'src/data/post');
  let live = 0;
  for (const name of await readdir(dir)) {
    if (!/\.(md|mdx)$/.test(name)) continue;
    const frontmatter = (await readFile(join(dir, name), 'utf8')).split(/^---$/m)[1] ?? '';
    if (!/^draft:\s*true\s*$/m.test(frontmatter)) live += 1;
  }
  return live;
}

async function fixtureCategory(entry) {
  const raw = await readFile(join(FIXTURES, entry.fixture), 'utf8');
  const frontmatter = raw.split(/^---$/m)[1] ?? '';
  const match = /^category:\s*(\S+)\s*$/m.exec(frontmatter);
  if (!match) throw new Error(`mutation smoke: fixture ${entry.fixture} has no category for category-pagination`);
  return match[1];
}

async function livePostCountByCategory(copySite, category) {
  const dir = join(copySite, 'src/data/post');
  let live = 0;
  for (const name of await readdir(dir)) {
    if (!/\.(md|mdx)$/.test(name)) continue;
    const frontmatter = (await readFile(join(dir, name), 'utf8')).split(/^---$/m)[1] ?? '';
    if (/^draft:\s*true\s*$/m.test(frontmatter)) continue;
    if (new RegExp(`^category:\\s*${category}\\s*$`, 'm').test(frontmatter)) live += 1;
  }
  return live;
}

async function categoryPaginationArtifacts(copySite, category) {
  const page2Path = `dist/blog/category/${category}/page/2.html`;
  const page2Html = await readFile(join(copySite, page2Path), 'utf8').catch(() => null);
  if (page2Html === null) throw new Error(`${page2Path} was not built`);
  const robots = robotsMeta(page2Html);
  if (!/noindex/.test(robots) || !/follow/.test(robots))
    throw new Error(`category page 2 robots is not noindex, follow: ${robots}`);
  if (!canonicalHref(page2Html).endsWith(`/blog/category/${category}/page/2`))
    throw new Error(`category page 2 canonical is not self: ${canonicalHref(page2Html)}`);
  const page1Html = await readFile(join(copySite, `dist/blog/category/${category}.html`), 'utf8');
  if (/noindex/.test(robotsMeta(page1Html))) throw new Error('category page 1 carries noindex');
  if (!canonicalHref(page1Html).endsWith(`/blog/category/${category}`))
    throw new Error(`category page 1 canonical is not the bare route: ${canonicalHref(page1Html)}`);
  return { robots, canonical: canonicalHref(page2Html) };
}

async function runCategoryPaginationFamily(copySite, entry) {
  const category = await fixtureCategory(entry);
  const live = await livePostCountByCategory(copySite, category);
  const clones = Math.max(0, LIVE_POST_TARGET - live);
  const planted = [];
  for (let index = 1; index <= clones; index += 1) {
    const target = join(copySite, 'src/data/post', `mutation-category-post-${String(index).padStart(2, '0')}.md`);
    await copyFile(join(FIXTURES, entry.fixture), target);
    planted.push(target);
  }
  try {
    const built = await build(copySite);
    if (built.code !== 0)
      return { ok: false, reason: `build with ${clones} category clones failed: ${built.output.slice(-400)}` };
    const proof = await categoryPaginationArtifacts(copySite, category);
    if (
      clones > 0 &&
      !(await readFile(join(copySite, `dist/blog/category/${category}/page/2.html`), 'utf8')).includes(
        'mutation-category-post'
      )
    )
      return { ok: false, reason: 'category page 2 lists no planted live post' };
    return {
      ok: true,
      reason: `${category}: ${live} live + ${clones} clones; robots ${proof.robots}, canonical ${proof.canonical}`,
    };
  } finally {
    await Promise.all(planted.map((path) => rm(path, { force: true })));
  }
}

async function fixtureTag(entry) {
  const frontmatter = (await readFile(join(FIXTURES, entry.fixture), 'utf8')).split(/^---$/m)[1] ?? '';
  const match = /^tags:\s*\n\s+-\s+(\S+)\s*$/m.exec(frontmatter);
  if (!match) throw new Error(`mutation smoke: fixture ${entry.fixture} has no tag for tag-pagination`);
  return match[1];
}

async function taggedPostIds(copySite, tag) {
  const dir = join(copySite, 'src/data/post');
  const ids = [];
  for (const name of await readdir(dir)) {
    if (!/\.(md|mdx)$/.test(name)) continue;
    const { frontmatter } = parseEntrySource(await readFile(join(dir, name), 'utf8'));
    if (isPublished({ data: frontmatter }) && (frontmatter.tags ?? []).includes(tag)) {
      ids.push(name.replace(/\.mdx?$/, ''));
    }
  }
  return ids;
}

async function runTagPaginationFamily(copySite, entry) {
  const tag = await fixtureTag(entry);
  const route = `/blog/tag/${tag}`;
  const live = (await taggedPostIds(copySite, tag)).length;
  const clones = Math.max(0, LIVE_POST_TARGET - live);
  const planted = [];
  for (let index = 1; index <= clones; index += 1) {
    const target = join(copySite, 'src/data/post', `mutation-tag-post-${String(index).padStart(2, '0')}.md`);
    await copyFile(join(FIXTURES, entry.fixture), target);
    planted.push(target);
  }
  try {
    const built = await build(copySite);
    if (built.code !== 0)
      return { ok: false, reason: `build with ${planted.length} tag clones failed: ${built.output.slice(-400)}` };
    const read = (file) => readFile(join(copySite, 'dist', file), 'utf8').catch(() => '');
    const page1Html = await read(`${route}.html`);
    const page2Html = await read(`${route}/page/2.html`);
    const problems = [
      ...tagArchiveFindings({
        route,
        page1Html,
        page2Html,
        hasPage3: (await read(`${route}/page/3.html`)) !== '',
        sitemap: await read('sitemap-0.xml'),
      }),
      ...tagArchiveListingFindings({
        page1Html,
        page2Html,
        tagged: await taggedPostIds(copySite, tag),
        pageSize: PAGE_SIZE,
      }),
    ];
    if (problems.length > 0) return { ok: false, reason: problems.join('; ') };
    return {
      ok: true,
      reason: `${tag}: ${live} live + ${clones} clones; robots ${robotsContent(page2Html)}, canonical ${canonicalHref(page2Html)}`,
    };
  } finally {
    await Promise.all(planted.map((path) => rm(path, { force: true })));
  }
}

async function runBlogPaginationFamily(copySite, entry) {
  const live = await livePostCount(copySite);
  const clones = Math.max(0, LIVE_POST_TARGET - live);
  const planted = [];
  for (let index = 1; index <= clones; index += 1) {
    const target = join(copySite, 'src/data/post', `mutation-live-post-${String(index).padStart(2, '0')}.md`);
    await copyFile(join(FIXTURES, entry.fixture), target);
    planted.push(target);
  }
  try {
    const built = await build(copySite);
    if (built.code !== 0)
      return { ok: false, reason: `build with ${clones} live clones failed: ${built.output.slice(-400)}` };
    const proof = await paginationArtifacts(copySite);
    if (clones > 0 && !(await readFile(join(copySite, 'dist/blog/page/2.html'), 'utf8')).includes('mutation-live-post'))
      return { ok: false, reason: 'page 2 lists no planted live post' };
    return {
      ok: true,
      reason: `${live} live + ${clones} clones; robots ${proof.robots}, canonical ${proof.canonical}`,
    };
  } finally {
    await Promise.all(planted.map((path) => rm(path, { force: true })));
  }
}

const PAGINATION_RUNNERS = { category: runCategoryPaginationFamily, tag: runTagPaginationFamily };

async function runPaginationFamily(copySite, entry) {
  return (PAGINATION_RUNNERS[entry.scope] ?? runBlogPaginationFamily)(copySite, entry);
}

async function prepareCopy(work) {
  await run('rsync', [
    '-a',
    '--exclude=node_modules',
    '--exclude=.astro',
    '--exclude=dist',
    '--exclude=dist-visual',
    '--exclude=.og-cache',
    '--exclude=test-results',
    `${REPO}/`,
    join(work, 'repo/'),
  ]);
  const copySite = join(work, 'repo/site');
  await symlink(join(SITE, 'node_modules'), join(copySite, 'node_modules'));
  assertStandaloneRepo(copySite);
  return copySite;
}

export const EXECUTORS = {
  build: (copySite, entry, _work, baseline) => runBuildFamily(copySite, entry, baseline),
  'build-then-gate': (copySite, entry, work) => runBuildThenGateFamily(copySite, entry, work),
  gate: (copySite, entry, work) => runGateFamily(copySite, entry, work),
  pure: (copySite, entry) => {
    if (entry.check === 'semantic-title') return runPureFamily(copySite);
    if (Object.hasOwn(ORDER_CHECKS, entry.check)) return runOrderCheck(entry.check, copySite);
    if (Object.hasOwn(KEYWORD_CHECKS, entry.check)) return runKeywordCheck(entry.check, copySite);
    return runRepairCheck(entry.check, copySite);
  },
  pagination: (copySite, entry) => runPaginationFamily(copySite, entry),
  specimen: async (copySite, entry, work) => {
    await restoreDist(copySite, work);
    const specimen = SPECIMENS[entry.specimen];
    const site = specimen.scene ? await specimen.scene({ copySite, work }) : copySite;
    return proveWithSpecimen(specimen, { copySite: site, run });
  },
  'lh-record': (copySite, _entry, work) => proveRecordRefusal({ copySite, work, run }),
};

const BASELINE_ROW = 'baseline-green-copy';
const TWINS_ROW = 'compliant-twins-green';
const SYNTHETIC_ROWS = [BASELINE_ROW, TWINS_ROW];

export async function proveCompliantTwins(copySite, work, families) {
  const planting = families.filter((entry) => PLANTING_KINDS.includes(entry.kind));
  const copies = planting.flatMap((entry) => copiesOf(copySite, entry, entry.control));
  try {
    const built = await withCopies(copies, () => build(copySite));
    const problem = compliantProblem(
      'the build with every compliant twin planted',
      built,
      planting.flatMap((entry) => entry.tokens)
    );
    return {
      id: TWINS_ROW,
      ok: problem === null,
      reason: problem ?? `${copies.length} compliant twins built together, green, naming no family token`,
    };
  } finally {
    await restoreDist(copySite, work);
  }
}

export async function runSmoke({ copySite, work, fast, families, results }) {
  const baseline = await build(copySite);
  const green = baseline.code === 0;
  results.push({
    id: BASELINE_ROW,
    ok: green,
    reason: green ? 'pristine copy builds green' : baseline.output.slice(-400),
  });
  if (!green) return;
  await snapshotDist(copySite, work);
  results.push(await proveCompliantTwins(copySite, work, families));
  for (const entry of families) {
    const started = Date.now();
    const outcome =
      fast && entry.slow
        ? { skipped: true, reason: 'skipped: --fast (needs a full build or a browser)' }
        : await EXECUTORS[entry.kind](copySite, entry, work, baseline);
    results.push({ id: entry.id, ...outcome, seconds: Math.round((Date.now() - started) / 1000) });
  }
}

export function label(result) {
  if (result.skipped) return 'skip';
  return result.ok ? 'ok  ' : 'FAIL';
}

export function exitCodeFor(results) {
  if (results.some((result) => !result.ok && !result.skipped)) return 1;
  return results.some((result) => result.skipped) ? 2 : 0;
}

export function tally(results, familyCount, seconds) {
  const families = results.filter((result) => !SYNTHETIC_ROWS.includes(result.id));
  const proven = families.filter((result) => result.ok && !result.skipped).length;
  const skipped = families.filter((result) => result.skipped).length;
  const parts = [`mutation smoke: ${proven}/${familyCount} families proven`];
  if (skipped > 0) parts.push(`${skipped} skipped`);
  const failedCount = results.filter((result) => !result.ok && !result.skipped).length;
  if (failedCount > 0) parts.push(`${failedCount} FAILED`);
  return `${parts.join(', ')} in ${seconds}s`;
}

async function main() {
  const { fast } = parseArgs(process.argv.slice(2));
  const work = await mkdtemp(join(tmpdir(), 'mutation-smoke-'));
  const results = [];
  const started = Date.now();

  try {
    const families = manifestFamilies(FAMILIES);
    const copySite = await prepareCopy(work);
    await runSmoke({ copySite, work, fast, families, results });
  } catch (error) {
    results.push({ id: 'smoke-harness', ok: false, reason: error.message });
  }

  for (const result of results) console.log(`${label(result)} ${result.id}: ${result.reason}`);
  console.log(tally(results, FAMILIES.length, Math.round((Date.now() - started) / 1000)));
  const failed = results.filter((result) => !result.ok && !result.skipped);
  if (failed.length > 0 || process.env.MUTATION_SMOKE_KEEP) console.log(`workdir kept for inspection: ${work}`);
  else await rm(work, { recursive: true, force: true });
  process.exitCode = exitCodeFor(results);
}

if (invokedDirectly(import.meta.filename, process.argv[1])) {
  await main();
}
