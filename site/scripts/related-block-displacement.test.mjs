import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { postPageProps } from '../src/utils/post-neighbors.mjs';

const SITE_DIR = fileURLToPath(new URL('..', import.meta.url));

const COLLECTION_JSON_LD =
  '<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"CollectionPage","name":"Hub"}]}</script>';

const NOINDEX = '<meta name="robots" content="noindex, follow">';

const CATEGORY_HUB = '/blog/category/governance';

const link = (href) => `<a href="${href}">link</a>`;

const page = ({ head = '', main = '' }) =>
  `<!doctype html><html><head><title>t</title>${head}</head><body><header>${link('/blog')}</header><main>${main}</main><footer>${link('/')}</footer></body></html>`;

const entry = (index, noindexed) => ({
  id: `post-${String(index).padStart(2, '0')}`,
  data: {
    category: 'governance',
    publishDate: new Date(Date.UTC(2026, 9, index + 1)),
    noindex: noindexed.includes(index),
  },
});

const categoryOf = (size, noindexed = []) => Array.from({ length: size }, (_, index) => entry(index, noindexed));

const hub = (posts) =>
  page({
    head: COLLECTION_JSON_LD,
    main: `<ul>${posts.map(({ id }) => `<li>${link(`/blog/${id}`)}</li>`).join('')}</ul>`,
  });

const postPage = ({ post, previous, next, related }) => {
  const breadcrumb = `<nav aria-label="Breadcrumb">${link('/blog')}${link(CATEGORY_HUB)}</nav>`;
  const neighbours = [previous, next]
    .filter(Boolean)
    .map((other) => link(`/blog/${other.id}`))
    .join('');
  const cards = related.map((other) => `<article><h3>${link(`/blog/${other.id}`)}</h3></article>`).join('');
  return page({
    head: post.data.noindex ? NOINDEX : '',
    main: `${breadcrumb}<article><nav aria-label="More in this category">${neighbours}</nav>${cards}</article>`,
  });
};

const newestEightOnly = (posts) =>
  postPageProps(posts).map((props) => ({
    ...props,
    related: posts
      .filter(({ id }) => id !== props.post.id)
      .reverse()
      .slice(0, 8),
  }));

const siteOf = (posts, propsOf = postPageProps) => ({
  'index.html': page({ main: `<p>${link('/blog')}</p>` }),
  'blog.html': hub(posts),
  [`${CATEGORY_HUB.slice(1)}.html`]: hub(posts),
  ...Object.fromEntries(propsOf(posts).map((props) => [`blog/${props.post.id}.html`, postPage(props)])),
});

const runGate = async (files) => {
  const dist = await mkdtemp(join(tmpdir(), 'related-block-'));
  try {
    for (const [name, html] of Object.entries(files)) {
      await mkdir(dirname(join(dist, name)), { recursive: true });
      await writeFile(join(dist, name), html);
    }
    return spawnSync('node', ['scripts/orphan-gate.mjs', dist], { cwd: SITE_DIR, encoding: 'utf8' });
  } finally {
    await rm(dist, { recursive: true, force: true });
  }
};

const stranded = (run) =>
  [...run.stdout.matchAll(/^ {2}(\/blog\/post-\d+) is linked only from/gm)].map(([, route]) => route);

test('a category of any size strands no post, whatever number of posts the writer has added', async () => {
  for (const size of [2, 9, 10, 12, 26, 40]) {
    const run = await runGate(siteOf(categoryOf(size)));

    assert.equal(run.status, 0, `${size} posts: ${run.stdout}${run.stderr}`);
    assert.match(run.stdout, new RegExp(`chrome-only: 0 of ${size} routes that must earn a body link`), `${size}`);
  }
});

test('a post marked noindex neither is named nor leaves the post after it without a source', async () => {
  for (const noindexed of [[0], [11], [3, 4, 5], [0, 11]]) {
    const run = await runGate(siteOf(categoryOf(12, noindexed)));

    assert.equal(run.status, 0, `${noindexed}: ${run.stdout}${run.stderr}`);
  }
});

test('a block of the newest eight and nothing more names every post beyond the nine newest, so this check can see the defect', async () => {
  const run = await runGate(siteOf(categoryOf(12), newestEightOnly));

  assert.equal(run.status, 1, run.stdout + run.stderr);
  assert.deepEqual(stranded(run).sort(), ['/blog/post-00', '/blog/post-01', '/blog/post-02']);
});

test('a category of one has no block to appear in, so its only post is named', async () => {
  const run = await runGate(siteOf(categoryOf(1)));

  assert.deepEqual(stranded(run), ['/blog/post-00']);
});

test('a category whose other posts are all noindex has no source for its one indexable post, so that post is named', async () => {
  const run = await runGate(siteOf(categoryOf(5, [0, 1, 2, 3])));

  assert.deepEqual(stranded(run), ['/blog/post-04']);
});
