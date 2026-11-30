import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';

import { brandFromDisk } from '../src/utils/brand.mjs';
import { BOOKING_URL } from '../src/utils/booking.mjs';
import { manifestPath, pagePath } from '../src/utils/search-index.mjs';
import { autowriterSpecimens } from './autowriter-specimens.mjs';
import { boundedIndexSpecimens, firstPostUrl } from './bounded-index-specimens.mjs';
import { engineSpecimens } from './engine-specimens.mjs';
import { paritySpecimens } from './parity-specimens.mjs';
import { evidenceSpecimens } from './evidence-specimens.mjs';
import { jsonldSpecimens } from './jsonld-specimens.mjs';
import { keywordSpecimens } from './keyword-specimens.mjs';
import { linkRotSpecimens } from './link-rot-specimens.mjs';
import { paginatedCopySpecimens } from './paginated-copy-specimens.mjs';
import { partitionSpecimens } from './partition-specimens.mjs';
import { pressSpecimens } from './press-specimens.mjs';
import { relatedBlockSpecimens } from './related-block-specimens.mjs';
import { REGISTERS_BEGIN } from './registers.mjs';
import { scheduleSpecimens } from './schedule-specimens.mjs';
import { FIRST_QUERY_BUDGET_BYTES } from './search-budget.mjs';
import { SPEC_SPECIMENS } from './spec-specimens.mjs';
import { unattendedSpecimens } from './unattended-specimens.mjs';
import { LLMS_TXT_MAX_BYTES } from './machine.mjs';

const ANSI_SEQUENCE = new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, 'g');
export const flatten = (output) => String(output).replace(ANSI_SEQUENCE, '').replace(/\s+/g, ' ');
const tail = (output) => flatten(output).slice(-300);

const ORIGIN = `https://${brandFromDisk().name}`;
const ORPHAN_SHARD = 'post-99';

const git = (path, ...args) => execFileSync('git', [...args, path], { cwd: dirname(path), stdio: 'ignore' });

const gitOutput = (cwd, ...args) =>
  execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

export function assertStandaloneRepo(repo) {
  const top = gitOutput(repo, 'rev-parse', '--show-toplevel');
  const gitDir = gitOutput(repo, 'rev-parse', '--absolute-git-dir');
  if (!gitDir.startsWith(`${top}/`))
    throw new Error(
      `git directory ${gitDir} lies outside ${top}, so a specimen staged there would reach another repository`
    );
}

const WORKING_REPO = resolve(import.meta.dirname, '..', '..');

const refuseWorkingRepo = (path) => {
  const inside = relative(WORKING_REPO, resolve(path));
  if (inside && !inside.startsWith('..')) {
    throw new Error(
      `a specimen addressed ${inside} of the working repository; plant into a copy, never into the tree the gates read`
    );
  }
};

export async function addUntrackedFile(path, content) {
  refuseWorkingRepo(path);
  const created = await mkdir(dirname(path), { recursive: true });
  await writeFile(path, content);
  return () => rm(created ?? path, { recursive: true, force: true });
}

export async function addFile(path, content) {
  const removeFile = await addUntrackedFile(path, content);
  git(path, 'add', '-f');
  return async () => {
    git(path, 'rm', '-q', '--cached', '-f');
    await removeFile();
  };
}

export async function removeFile(path) {
  refuseWorkingRepo(path);
  const pristine = await readFile(path, 'utf8');
  await rm(path);
  return () => writeFile(path, pristine);
}

export async function editFile(path, change) {
  refuseWorkingRepo(path);
  const pristine = await readFile(path, 'utf8');
  const edited = change(pristine);
  if (edited === pristine) throw new Error(`specimen edit changed nothing in ${path}`);
  await writeFile(path, edited);
  return () => writeFile(path, pristine);
}

async function addPage(copySite, route, html) {
  const file = join(copySite, 'dist', `${route}.html`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
  return () => rm(file, { force: true });
}

async function moveAside(path) {
  const aside = `${path}.specimen-aside`;
  await rename(path, aside);
  return () => rename(aside, path);
}

const PENDING_FILE = 'scripts/mutation-pending.mjs';
const PENDING_ANCHOR = 'export const PENDING = [';
const plantPendingEntry = (copySite, change) =>
  editFile(join(copySite, PENDING_FILE), (text) =>
    text.replace(
      PENDING_ANCHOR,
      `${PENDING_ANCHOR}\n  { gate: 'gate:zz-specimen', change: '${change}', reason: 'planted specimen' },`
    )
  );

const ARCHIVED_SPECIMEN_CHANGE = 'zz-archived-specimen';

async function plantArchivedPendingEntry(copySite) {
  const restorePending = await plantPendingEntry(copySite, ARCHIVED_SPECIMEN_CHANGE);
  const removeArchive = await addUntrackedFile(
    join(copySite, `../openspec/changes/archive/2026-01-01-${ARCHIVED_SPECIMEN_CHANGE}/proposal.md`),
    '# Archived specimen\n'
  );
  return async () => {
    await removeArchive();
    await restorePending();
  };
}

const DUPLICATE_ID_PAGE =
  '<!DOCTYPE html><html lang="en"><head><title>x</title></head><body><p id="a"></p><p id="a"></p></body></html>';
const UNLABELLED_IMAGE_PAGE =
  '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">' +
  '<title>Specimen</title><meta name="description" content="A planted specimen page."></head>' +
  '<body><main><h1>Specimen</h1><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" width="10" height="10"></main></body></html>';
const CONTROLLED_WORD_PAGE =
  '<!DOCTYPE html><html lang="en"><head><title>Specimen</title></head><body><main><h1>Specimen</h1><p>We commence the work on Monday.</p></main></body></html>';
const LONG_SENTENCE_PAGE =
  '<!DOCTYPE html><html lang="en"><head><title>Specimen</title></head><body><main><h1>Specimen</h1><p>We keep the plan short. The owner reads it each week. Every row names one person. The register lists every system the company runs, and each row names one owner, one risk tier, one review date and one short note on what the system does, who may use it and what data it may see at work. A new row takes a day.</p></main></body></html>';
const specimenPage = (sentences) =>
  `<!DOCTYPE html><html lang="en"><head><title>Specimen</title></head><body><main><h1>Specimen</h1><p>${sentences.join(' ')}</p></main></body></html>`;
const LONG_ROW_SENTENCE =
  'Each row names one owner, one risk tier, one review date and one short note on what the system does, who may use it and what data it may see.';
const SHORT_ROW_SENTENCE = 'A new row takes a day.';
const sentencesOf = (sentence, count) => Array.from({ length: count }, () => sentence);
const LONG_SENTENCES_OVER_SHARE_PAGE = specimenPage([
  ...sentencesOf(LONG_ROW_SENTENCE, 2),
  ...sentencesOf(SHORT_ROW_SENTENCE, 7),
]);
const LONG_SENTENCES_OVER_CAP_PAGE = specimenPage([
  ...sentencesOf(LONG_ROW_SENTENCE, 8),
  ...sentencesOf(SHORT_ROW_SENTENCE, 32),
]);
const LIGHTHOUSE_ROUTES = 'tests/guard-mutations/fixtures/lighthouse-specimen-routes.json';
const DEAD_PATH_SENTENCE = 'Read `docs/zz-specimen-missing.md` first.';
const DEMAND_REPORT = '../audits/search-demand.md';
const DEMAND_PROMPT = { text: 'zz specimen prompt about measured demand', route: '/zz-specimen-route' };

const addDemandPrompt = (copySite) =>
  editFile(join(copySite, '../docs/SEMANTIC-CORE.md'), (core) =>
    core.replace(
      '### GAP register',
      `**99. ${DEMAND_PROMPT.text}**\nMust win: \`${DEMAND_PROMPT.route}\`.\n\n### GAP register`
    )
  );

function addUnprovenRow(report) {
  const lines = report.split('\n');
  const header = lines.findIndex((line) => /^\|\s*#\s*\|/.test(line) && line.includes('Impressions'));
  if (header === -1) throw new Error('specimen found no per-prompt table in the demand report');
  const names = lines[header]
    .split('|')
    .slice(1, -1)
    .map((cell) => cell.trim());
  const cells = {
    '#': '99',
    Prompt: DEMAND_PROMPT.text,
    'Must win': `\`${DEMAND_PROMPT.route}\``,
    Impressions: 'unproven',
  };
  lines.splice(header + 2, 0, `| ${names.map((name) => cells[name] ?? '-').join(' | ')} |`);
  return lines.join('\n');
}

const SERVICE_ROBOTS = [
  '<meta content="index, follow" name="robots">',
  '<meta content="noindex, follow" name="robots">',
];

async function noindexEveryServicePage(copySite) {
  const directory = join(copySite, 'dist/services');
  const pages = (await readdir(directory)).filter((name) => name.endsWith('.html'));
  const restores = await Promise.all(
    pages.map((page) => editFile(join(directory, page), (html) => html.replace(...SERVICE_ROBOTS)))
  );
  return () => Promise.all(restores.map((restore) => restore()));
}

const withNoLiveServices = (token) => ({ gate: 'gate:machine', token, plant: noindexEveryServicePage });

const withBodiesInRows = (text) => {
  const rows = JSON.parse(text);
  const bodyBytes = Math.ceil(FIRST_QUERY_BUDGET_BYTES / rows.length);
  return JSON.stringify(rows.map((row) => [...row, randomBytes(bodyBytes).toString('base64')]));
};

export const SPECIMENS = {
  paid: {
    gate: 'gate:paid',
    token: 'loads https://widget.zz-specimen-vendor.example',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/about.html'), (html) =>
        html.replace('</body>', '<script src="//widget.zz-specimen-vendor.example/w.js"></script></body>')
      ),
  },
  'paid-claim': {
    gate: 'gate:paid',
    token: '/privacy denies analytics',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/privacy.html'), (html) =>
        html.replace(/Cloudflare Web Analytics counts page views/, 'No analytics runs at all')
      ),
  },
  'paid-blocking': {
    gate: 'gate:paid',
    token: 'from a markup tag',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/about.html'), (html) =>
        html.replace('</body>', '<script src="https://static.cloudflareinsights.com/beacon.min.js"></script></body>')
      ),
  },
  html: {
    gate: 'gate:html',
    token: 'no-dup-id',
    plant: (copySite) => addPage(copySite, 'zz-specimen', DUPLICATE_ID_PAGE),
  },
  links: {
    gate: 'gate:links',
    token: 'zz-specimen-missing',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/about.html'), (html) =>
        html.replace('</body>', '<a href="/zz-specimen-missing/">x</a></body>')
      ),
  },
  linksMalformed: {
    gate: 'gate:links',
    token: 'LINKS malformed https://zz specimen.example/malformed (contains whitespace)',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/about.html'), (html) =>
        html.replace('</body>', '<a href="https://zz specimen.example/malformed">x</a></body>')
      ),
  },
  orphans: {
    gate: 'gate:orphans',
    token: 'zero inbound links /zz-specimen',
    plant: async (copySite) =>
      addPage(copySite, 'zz-specimen', await readFile(join(copySite, 'dist/about.html'), 'utf8')),
  },
  bookingCta: {
    gate: 'gate:content',
    token: `/about booking-cta-missing [no link to ${BOOKING_URL} inside <main>`,
    plant: (copySite) =>
      editFile(join(copySite, 'dist/about.html'), (html) =>
        html.replace(/<main\b[\s\S]*<\/main>/, (main) => main.replaceAll(BOOKING_URL, '#'))
      ),
  },
  chromeOnly: {
    gate: 'gate:orphans',
    token: '/zz-specimen is linked only from the header, footer or breadcrumb of 1 page',
    plant: async (copySite) => {
      const removePage = await addPage(
        copySite,
        'zz-specimen',
        await readFile(join(copySite, 'dist/about.html'), 'utf8')
      );
      const removeLink = await editFile(join(copySite, 'dist/pricing.html'), (html) =>
        html.replace('</footer>', '<a href="/zz-specimen">x</a></footer>')
      );
      return async () => {
        await removeLink();
        await removePage();
      };
    },
  },
  dates: {
    gate: 'gate:machine',
    token: '/security modified dates disagree',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/security.html'), (html) =>
        html.replace(/"dateModified":"[^"]+"/, '"dateModified":"2026-09-13T00:00:00.000Z"')
      ),
  },
  datesCollapse: {
    gate: 'gate:machine',
    token: 'T20:40:28.000Z is not an editorial date (midnight UTC)',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/sitemap-0.xml'), (xml) =>
        xml.replace(
          new RegExp(`(<loc>${ORIGIN}/about</loc><lastmod>\\d{4}-\\d{2}-\\d{2})T00:00:00\\.000Z`),
          '$1T20:40:28.000Z'
        )
      ),
  },
  agents: {
    gate: 'gate:agents',
    token: 'leaves ai-input unsaid',
    plant: (copySite) => editFile(join(copySite, 'dist/_headers'), (text) => text.replace(' ai-input=yes,', '')),
  },
  'agents-openapi-drift': {
    gate: 'gate:agents',
    token: 'is shipped but undescribed',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/openapi.json'), (text) => {
        const document = JSON.parse(text);
        delete document.paths['/feed.json'];
        return JSON.stringify(document);
      }),
  },
  'agents-manifest-dangles': {
    gate: 'gate:agents',
    token: 'is named but not shipped',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/.well-known/ai-catalog.json'), (text) =>
        text.replace('/llms.txt', '/llms-removed.txt')
      ),
  },
  'agents-link-header-leaks': {
    gate: 'gate:agents',
    token: 'carries no Link rule',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/_headers'), (text) => text.replace('\n/\n  Link:', '\n/*\n  Link:')),
  },
  'agents-markdown-handler-gone': {
    gate: 'gate:agents',
    token: 'ships no edge handler',
    plant: (copySite) => removeFile(join(copySite, 'dist/_worker.js')),
  },
  'agents-head-link-drifts': {
    gate: 'gate:agents',
    token: 'ai-catalog-v2.json is named but not shipped',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/index.html'), (html) =>
        html.replace('href="/.well-known/ai-catalog.json"', 'href="/.well-known/ai-catalog-v2.json"')
      ),
  },
  agentsLlmsWithoutAnH1: {
    gate: 'gate:agents',
    token: 'llms/zz-specimen-without-an-h1.txt: the first non-empty line is not an H1 heading',
    plant: (copySite) =>
      addUntrackedFile(
        join(copySite, 'dist/llms/zz-specimen-without-an-h1.txt'),
        `Specimen shard\n\n# Specimen\n\n- [Home](${ORIGIN}/): the home page of the specimen\n`
      ),
  },
  agentsLlmsUnderTheFloor: {
    gate: 'gate:agents',
    token: 'llms/zz-specimen-under-the-floor.txt: 36 characters, under the 50-character minimum',
    plant: (copySite) =>
      addUntrackedFile(
        join(copySite, 'dist/llms/zz-specimen-under-the-floor.txt'),
        `# Ы\n[${'ы'.repeat(15)}](https://e.co/)`
      ),
  },
  agentsLlmsWithOnlyABareUrl: {
    gate: 'gate:agents',
    token: 'llms/zz-specimen-with-only-a-bare-url.txt: no Markdown link [text](url); 1 bare URL does not count',
    plant: (copySite) =>
      addUntrackedFile(
        join(copySite, 'dist/llms/zz-specimen-with-only-a-bare-url.txt'),
        `# Specimen\n\nSee ${ORIGIN}/about for the specimen and its page.\n`
      ),
  },
  agentsCatalogFailsTheArdValidator: {
    gate: 'gate:agents',
    token: "Missing required 'specVersion' root property.",
    plant: (copySite) =>
      editFile(join(copySite, 'dist/.well-known/ai-catalog.json'), (text) => {
        const document = JSON.parse(text);
        delete document.specVersion;
        return JSON.stringify(document);
      }),
  },
  agentsSpecPageDigestDrifts: {
    gate: 'gate:agents',
    token: 'spec/evals-baseline/1.0.html shows SHA-256',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/spec/evals-baseline/1.0.html'), (html) =>
        html.replace(/(data-artefact-digest>)([0-9a-f])/, (_, head, first) => `${head}${first === '0' ? '1' : '0'}`)
      ),
  },
  agentsSpecServedFileDrifts: {
    gate: 'gate:agents',
    token: 'spec/evals-baseline/1.0.md shows SHA-256',
    plant: (copySite) => editFile(join(copySite, 'dist/spec/evals-baseline/1.0/vectors.json'), (text) => `${text} `),
  },
  agentsSpecSidecarDigestDrifts: {
    gate: 'gate:agents',
    token: 'spec/evals-baseline/1.0.md shows SHA-256',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/spec/evals-baseline/1.0.md'), (text) =>
        text.replace(/(SHA-256 `)([0-9a-f])/, (_, head, first) => `${head}${first === '0' ? '1' : '0'}`)
      ),
  },
  agentsSpecArtefactUnlisted: {
    gate: 'gate:agents',
    token: 'spec/evals-baseline/1.0.html does not list /spec/evals-baseline/1.0/baseline.schema.json',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/spec/evals-baseline/1.0.html'), (html) => {
        const mark = html.indexOf('data-artefact="/spec/evals-baseline/1.0/baseline.schema.json"');
        if (mark === -1) return html;
        return html.slice(0, html.lastIndexOf('<li', mark)) + html.slice(html.indexOf('</li>', mark) + '</li>'.length);
      }),
  },
  agentsSpecMirrorLayoutMoves: {
    gate: 'gate:agents',
    token: 'the layout of that checkout moved',
    plant: (copySite) =>
      editFile(join(copySite, 'src/data/spec/evals-baseline-1.0/mirror.json'), () =>
        JSON.stringify({ 'vectors.json': { checkout: '.', path: 'fixtures/vector.json' } })
      ),
  },
  machine: {
    gate: 'gate:machine',
    token: 'feed.json does not mirror rss.xml item-for-item',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/feed.json'), (text) => {
        const feed = JSON.parse(text);
        feed.items.pop();
        return JSON.stringify(feed);
      }),
  },
  canonical: {
    gate: 'gate:machine',
    token: `/about canonical is ${ORIGIN}/about.html, expected ${ORIGIN}/about`,
    plant: (copySite) =>
      editFile(join(copySite, 'dist/about.html'), (html) =>
        html.replace(
          `<link href="${ORIGIN}/about" rel="canonical">`,
          `<link href="${ORIGIN}/about.html" rel="canonical">`
        )
      ),
  },
  search: {
    gate: 'gate:search',
    token: `bytes gz (over ${FIRST_QUERY_BUDGET_BYTES})`,
    plant: async (copySite) => {
      const { version } = JSON.parse(await readFile(join(copySite, 'dist', manifestPath), 'utf8'));
      return editFile(join(copySite, 'dist', pagePath(version, 0)), withBodiesInRows);
    },
  },
  skills: {
    gate: 'gate:skills',
    token: 'scripts/zz-specimen-missing.mjs does not resolve',
    plant: (copySite) =>
      addFile(
        join(copySite, '.agents/skills/zz-specimen.md'),
        '# Specimen\n\nRun `scripts/zz-specimen-missing.mjs` before anything else.\n'
      ),
  },
  evidence: {
    gate: 'gate:evidence',
    token: 'no-provenance audits/phase-zz/REPORT.md',
    plant: (copySite) =>
      addFile(
        join(copySite, '../audits/phase-zz/REPORT.md'),
        '# Report\n\nGenerated from raw check output. All green.\n'
      ),
  },
  registers: {
    gate: 'gate:registers',
    token: 'registers-drift',
    plant: (copySite) =>
      editFile(join(copySite, '../docs/SEMANTIC-CORE.md'), (text) =>
        text.replace(REGISTERS_BEGIN, `${REGISTERS_BEGIN}\n| zz-specimen | /nowhere | 0 |`)
      ),
  },
  docsRecord: {
    gate: 'gate:docs',
    token: 'dead-path investigation/zz-specimen.md',
    plant: (copySite) =>
      addFile(
        join(copySite, '../investigation/zz-specimen.md'),
        `---\nrecord: false\n---\n\n# Not a record\n\n${DEAD_PATH_SENTENCE}\n`
      ),
  },
  docsIndexMarked: {
    gate: 'gate:docs',
    token: 'dead-path investigation/00-INDEX.md',
    plant: (copySite) =>
      editFile(
        join(copySite, '../investigation/00-INDEX.md'),
        (text) => `---\nrecord: true\n---\n${text}\n${DEAD_PATH_SENTENCE}\n`
      ),
  },
  docsRecordOutsideCorpus: {
    gate: 'gate:docs',
    token: 'dead-path docs/zz-specimen.md',
    plant: (copySite) =>
      addFile(
        join(copySite, '../docs/zz-specimen.md'),
        `---\nrecord: true\n---\n\n# Marked, but not under investigation\n\n${DEAD_PATH_SENTENCE}\n`
      ),
  },
  docsIgnoredPath: {
    gate: 'gate:docs',
    token: 'ignored-path docs/zz-specimen-ignored.md: audits/phase-local/zz-specimen.json',
    plant: async (copySite) => {
      const removeIgnored = await addUntrackedFile(join(copySite, '../audits/phase-local/zz-specimen.json'), '[]');
      const removeDoc = await addFile(
        join(copySite, '../docs/zz-specimen-ignored.md'),
        '# Not a real doc\n\nThe build writes `audits/phase-local/zz-specimen.json`.\n'
      );
      return async () => {
        await removeDoc();
        await removeIgnored();
      };
    },
  },
  docsArchiveDeadPath: {
    gate: 'gate:docs',
    token: 'dead-path openspec/changes/archive/2026-01-01-zz-specimen/design.md',
    plant: (copySite) =>
      addFile(
        join(copySite, '../openspec/changes/archive/2026-01-01-zz-specimen/design.md'),
        `# Archived specimen\n\n${DEAD_PATH_SENTENCE}\n`
      ),
  },
  routesShrink: {
    gate: 'gate:routes',
    token: 'ROUTES UNEXPLAINED REMOVAL /zz-specimen-route',
    plant: (copySite) =>
      editFile(join(copySite, '../audits/routes.json'), (ledger) =>
        JSON.stringify([...JSON.parse(ledger), '/zz-specimen-route'])
      ),
  },
  brand: {
    gate: 'gate:brand',
    token: 'src/utils/zz-specimen.mjs:1',
    plant: (copySite) =>
      addFile(
        join(copySite, 'src/utils/zz-specimen.mjs'),
        `export const TYPED_BRAND = '${brandFromDisk(join(copySite, 'src/config.yaml')).name}';\n`
      ),
  },
  editorialRowUnreviewed: {
    gate: 'gate:editorial',
    token: 'unreviewed:',
    plant: (copySite) => moveAside(join(copySite, '../audits/phase-4.7/dispositions/faq.json')),
  },
  pendingUnknownChange: {
    gate: 'gate:plan',
    token: 'pending-specimen-unknown-change',
    plant: (copySite) => plantPendingEntry(copySite, '99-zz-specimen'),
  },
  pendingChangeArchived: {
    gate: 'gate:plan',
    token: 'pending-specimen-change-archived',
    plant: plantArchivedPendingEntry,
  },
  wiringRemoved: {
    gate: 'gate:plan',
    token: 'gate-not-in-ci',
    plant: (copySite) =>
      editFile(join(copySite, '../.github/workflows/ci.yml'), (text) =>
        text.replace('npm run gate:editorial', 'echo skipped')
      ),
  },
  gateWaivedByProse: {
    gate: 'gate:plan',
    token: 'unwaivable-gate-declared-local-only',
    plant: (copySite) =>
      editFile(join(copySite, 'package.json'), (text) =>
        text.replace('"localOnlyGates": {', '"localOnlyGates": {\n    "gate:spec": "slow on my laptop",')
      ),
  },
  visualAxe: {
    gate: 'gate:visual',
    env: { CI: '1' },
    args: ['--project=desktop', '--grep', '(/about|/zz-specimen) has no accessibility violations in light'],
    token: 'image-alt: 1 node(s)',
    plant: (copySite) => addPage(copySite, 'zz-specimen', UNLABELLED_IMAGE_PAGE),
  },
  visualLayoutRegression: {
    gate: 'gate:visual',
    env: { CI: '1' },
    args: ['--project=desktop', '--grep', '/blog renders as recorded in light'],
    token: 'toHaveScreenshot(expected) failed',
    plant: (copySite) =>
      editFile(join(copySite, 'src/components/site/PostCard.astro'), (text) =>
        text.replace('flex h-full flex-col border border-line p-6', 'flex h-full flex-col p-6')
      ),
  },
  humanControlledWord: {
    gate: 'gate:human',
    token: '/zz-specimen controlled-word: commence',
    plant: (copySite) => addPage(copySite, 'zz-specimen', CONTROLLED_WORD_PAGE),
  },
  humanSentenceOverCeiling: {
    gate: 'gate:human',
    token: '/zz-specimen sentence-longest:',
    plant: (copySite) => addPage(copySite, 'zz-specimen', LONG_SENTENCE_PAGE),
  },
  humanLongSentencesOverShare: {
    gate: 'gate:human',
    token: '/zz-specimen long-sentences: 2 of 9 sentences over 25 words, limit 1',
    plant: (copySite) => addPage(copySite, 'zz-specimen', LONG_SENTENCES_OVER_SHARE_PAGE),
  },
  humanLongSentencesOverCap: {
    gate: 'gate:human',
    token: '/zz-specimen long-sentences: 8 of 40 sentences over 25 words, limit 7',
    plant: (copySite) => addPage(copySite, 'zz-specimen', LONG_SENTENCES_OVER_CAP_PAGE),
  },
  lighthouseShard: {
    gate: 'gate:lh:one',
    env: { LH_ONLY_ROUTES: LIGHTHOUSE_ROUTES, LHCI_FORM_FACTOR: 'mobile', GATE_PHASE: 'specimen' },
    token: 'categories.accessibility failure for minScore assertion',
    plant: (copySite) => addPage(copySite, 'zz-specimen', UNLABELLED_IMAGE_PAGE),
  },
  lighthouseBothFactors: {
    gate: 'gate:lh',
    env: { LH_ONLY_ROUTES: LIGHTHOUSE_ROUTES, GATE_PHASE: 'specimen' },
    token: 'categories.accessibility failure for minScore assertion',
    plant: (copySite) => addPage(copySite, 'zz-specimen', UNLABELLED_IMAGE_PAGE),
  },
  lighthouseSelfWaivingNoindex: {
    gate: 'gate:lh:one',
    env: { LH_ONLY_ROUTES: LIGHTHOUSE_ROUTES, LHCI_FORM_FACTOR: 'mobile', GATE_PHASE: 'specimen' },
    token: 'categories.seo failure for minScore assertion',
    plant: (copySite) =>
      addPage(
        copySite,
        'zz-specimen',
        UNLABELLED_IMAGE_PAGE.replace('<img ', '<img alt="" ').replace(
          '<title>',
          '<meta name="robots" content="noindex, follow"><title>'
        )
      ),
  },
  machineLlmsLosesNoindex: {
    gate: 'gate:machine',
    token: 'carries X-Robots-Tag "all", its siblings carry noindex',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/_headers'), (text) =>
        text.replace('/llms/*\n  X-Robots-Tag: noindex', '/llms/*\n  X-Robots-Tag: all')
      ),
  },
  machineFileUnreferenced: {
    gate: 'gate:machine',
    token: '/zz-specimen/rss.xml is shipped but nothing references it',
    plant: (copySite) => addUntrackedFile(join(copySite, 'dist/zz-specimen/rss.xml'), '<rss></rss>'),
  },
  machineLlmsOverBudget: {
    gate: 'gate:machine',
    token: `bytes, over the ${LLMS_TXT_MAX_BYTES} byte guard`,
    plant: (copySite) =>
      editFile(join(copySite, 'dist/llms.txt'), (text) => `${text}\n${'padding '.repeat(LLMS_TXT_MAX_BYTES / 4)}\n`),
  },
  machineLlmsInlinesEntries: {
    gate: 'gate:machine',
    token: 'inline, entries of an unbounded collection belong in /llms/',
    plant: async (copySite) => {
      const url = await firstPostUrl(copySite);
      return editFile(
        join(copySite, 'dist/llms.txt'),
        (text) => `${text}\n- [Inlined](${url}): an entry listed inline\n`
      );
    },
  },
  machineLlmsCountDrifts: {
    gate: 'gate:machine',
    token: 'entries for post, its files hold',
    plant: (copySite) =>
      editFile(join(copySite, 'dist/llms.txt'), (text) =>
        text.replace(/(llms\/post\.txt\): )(\d+)/, (_, lead, count) => `${lead}${Number(count) + 1}`)
      ),
  },
  machineLlmsOrphanShard: {
    gate: 'gate:machine',
    token: `/llms/${ORPHAN_SHARD}.txt ships but the post index does not list it`,
    plant: (copySite) => addUntrackedFile(join(copySite, `dist/llms/${ORPHAN_SHARD}.txt`), '# Orphan shard\n'),
  },
  ...boundedIndexSpecimens({ editFile }),
  emptyCollectionIndexable: withNoLiveServices('/services is indexable but has no live service entry'),
  emptyCollectionMirrorShips: withNoLiveServices('/services.md ships but /services has no live service entry'),
  emptyCollectionListed: withNoLiveServices('/sitemap-0.xml lists /services but /services has no live service entry'),
  demandReportStale: {
    gate: 'gate:demand',
    token: 'report-stale audits/search-demand.md: measured 2020-01-01; refresh with npm run audit:demand',
    plant: (copySite) =>
      editFile(join(copySite, DEMAND_REPORT), (report) =>
        report.replace(/^([*_]*Measured:[*_]*\s*)\d{4}-\d{2}-\d{2}/m, (_, label) => `${label}2020-01-01`)
      ),
  },
  demandPromptWithoutRow: {
    gate: 'gate:demand',
    token: `prompt 99 "${DEMAND_PROMPT.text}" (must win ${DEMAND_PROMPT.route}) has no row in audits/search-demand.md`,
    plant: addDemandPrompt,
  },
  demandClaimOutrunsData: {
    gate: 'gate:demand',
    token: `docs/zz-specimen-claim.md:3: says prompt 99 is won, but audits/search-demand.md records 0 impressions for it ("${DEMAND_PROMPT.text}", must win ${DEMAND_PROMPT.route})`,
    plant: async (copySite) => {
      const restorePrompt = await addDemandPrompt(copySite);
      const restoreRow = await editFile(join(copySite, DEMAND_REPORT), addUnprovenRow);
      const removeClaim = await addFile(
        join(copySite, '../docs/zz-specimen-claim.md'),
        '# Specimen\n\nPrompt 99 is won.\n'
      );
      return async () => {
        await removeClaim();
        await restoreRow();
        await restorePrompt();
      };
    },
  },
  ...autowriterSpecimens({ addUntrackedFile, editFile, removeFile }),
  ...evidenceSpecimens({ addUntrackedFile }),
  ...engineSpecimens({ editFile, removeFile }),
  ...jsonldSpecimens({ editFile, moveAside }),
  ...paginatedCopySpecimens({ addUntrackedFile, editFile }),
  ...relatedBlockSpecimens({ editFile }),
  ...partitionSpecimens({ editFile, removeFile, addFile }),
  ...unattendedSpecimens({ editFile, removeFile }),
  ...paritySpecimens({ editFile, removeFile }),
  ...scheduleSpecimens({ editFile }),
  ...keywordSpecimens({ editFile }),
  ...linkRotSpecimens({ addUntrackedFile }),
  ...pressSpecimens(),
  ...SPEC_SPECIMENS,
};

const commandFor = (specimen, copySite, env = specimen.env) => {
  const npm = ['npm', 'run', specimen.gate, ...(specimen.args ? ['--', ...specimen.args] : [])];
  if (!env) return [npm[0], npm.slice(1), copySite];
  const assignments = Object.entries(env).map(([key, value]) => `${key}=${value}`);
  return ['env', [...assignments, ...npm], copySite];
};

const judgeWarning = (specimen, planted) => {
  if (planted.code !== 0)
    return {
      ok: false,
      reason: `${specimen.gate} refused the specimen, though it may only warn: ${tail(planted.output)}`,
    };
  if (!flatten(planted.output).includes(specimen.token))
    return { ok: false, reason: `${specimen.gate} stayed silent on the specimen, which it must warn about` };
  return {
    ok: true,
    reason: `${specimen.gate} warned on the specimen (${specimen.token}) and went through, silent without it`,
  };
};

export async function proveWithSpecimen(specimen, { copySite, run }) {
  const command = commandFor(specimen, copySite);
  const plantedCommand = specimen.plantedEnv
    ? commandFor(specimen, copySite, { ...specimen.env, ...specimen.plantedEnv })
    : command;
  const pristine = await run(...command);
  if (pristine.code !== 0)
    return { ok: false, reason: `${specimen.gate} was already red on the pristine copy: ${tail(pristine.output)}` };
  if (flatten(pristine.output).includes(specimen.token))
    return {
      ok: false,
      reason: `${specimen.gate} already prints "${specimen.token}" on the pristine copy, so the token proves nothing`,
    };

  const restore = await specimen.plant(copySite);
  let planted;
  try {
    planted = await run(...plantedCommand);
  } finally {
    await restore();
  }

  if (specimen.warns) return judgeWarning(specimen, planted);
  if (planted.code === 0) return { ok: false, reason: `${specimen.gate} stayed green on the specimen` };
  if (!flatten(planted.output).includes(specimen.token))
    return { ok: false, reason: `${specimen.gate} failed for the wrong reason: ${tail(planted.output)}` };
  return { ok: true, reason: `${specimen.gate} red on the specimen (${specimen.token}), green without it` };
}
