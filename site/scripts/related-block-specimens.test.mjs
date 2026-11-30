import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import { SPECIMENS } from './mutation-specimens.mjs';

const SITE_ROOT = join(import.meta.dirname, '..');
const MODULE = 'src/utils/post-neighbors.mjs';
const TESTS = 'src/utils/post-neighbors.test.mjs';
const NAMES = ['relatedBlockDropsTheSuccessor', 'relatedBlockRingKeepsNoindexPosts', 'relatedPagesShareOneCategory'];

const scratchCopy = () => {
  const copySite = mkdtempSync(join(tmpdir(), 'related-specimens-'));
  mkdirSync(join(copySite, 'src/utils'), { recursive: true });
  for (const file of [MODULE, TESTS]) cpSync(join(SITE_ROOT, file), join(copySite, file));
  return copySite;
};

const runTests = (copySite, env) => {
  const run = spawnSync(process.execPath, ['--test', TESTS], {
    cwd: copySite,
    encoding: 'utf8',
    env: { ...process.env, ...env, NODE_TEST_CONTEXT: undefined },
  });
  return { code: run.status, output: `${run.stdout}${run.stderr}` };
};

test('the three related-block plants run test:related through the dot reporter, because the spec reporter prints every passing test name', () => {
  for (const name of NAMES) {
    assert.equal(SPECIMENS[name]?.gate, 'test:related', name);
    assert.equal(SPECIMENS[name].env.NODE_OPTIONS, '--test-reporter=dot', name);
  }
});

test('each token is the name of a test the module carries, so a renamed test cannot leave a plant proving nothing', () => {
  const source = readFileSync(join(SITE_ROOT, TESTS), 'utf8');
  for (const name of NAMES) assert.ok(source.includes(`test('${SPECIMENS[name].token}'`), name);
});

test('each plant turns the module tests red with its own token, and restoring the file turns them green', async () => {
  for (const name of NAMES) {
    const copySite = scratchCopy();
    try {
      const specimen = SPECIMENS[name];
      const pristine = readFileSync(join(copySite, MODULE), 'utf8');

      const before = runTests(copySite, specimen.env);
      assert.equal(before.code, 0, `${name} pristine: ${before.output}`);
      assert.equal(before.output.includes(specimen.token), false, name);

      const restore = await specimen.plant(copySite);
      assert.notEqual(readFileSync(join(copySite, MODULE), 'utf8'), pristine, name);
      const planted = runTests(copySite, specimen.env);
      await restore();

      assert.notEqual(planted.code, 0, `${name} stayed green`);
      assert.ok(planted.output.includes(specimen.token), `${name} failed for another reason: ${planted.output}`);
      assert.equal(readFileSync(join(copySite, MODULE), 'utf8'), pristine, `${name} restored byte for byte`);
      assert.equal(runTests(copySite, specimen.env).code, 0, `${name} after restore`);
    } finally {
      rmSync(copySite, { recursive: true, force: true });
    }
  }
});
