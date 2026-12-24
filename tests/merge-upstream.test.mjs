import assert from 'node:assert/strict';
import test from 'node:test';
import {
  bumpPatchVersion,
  checkBalancedDetails,
  mergePackageManifest,
  mergeUpdateManagerBootstrap,
  pickLatestStableTag,
  updateCodexDevUpstreamNote,
  updateUpstreamBadge
} from '../scripts/merge-upstream.mjs';

test('pickLatestStableTag ignores prereleases and picks highest numeric semver', () => {
  assert.equal(
    pickLatestStableTag(['v2.9.9', 'v2.20.9', 'v2.20.21', 'v2.21.0-beta.26', 'v2.20.10']),
    'v2.20.21'
  );
  assert.equal(pickLatestStableTag(['v2.21.0-beta.1']), '');
});

test('bumpPatchVersion increments patch cleanly', () => {
  assert.equal(bumpPatchVersion('1.3.0'), '1.3.1');
  assert.equal(bumpPatchVersion('1.3.9'), '1.3.10');
  assert.throws(() => bumpPatchVersion('1.3.0-beta.1'));
});

test('mergePackageManifest keeps fork metadata while adopting upstream dependency changes', () => {
  const ours = {
    name: 'agy-powertools',
    version: '1.3.0',
    repository: { type: 'git', url: 'https://github.com/BlueMiniFatFish/agy-powertools.git' },
    dependencies: { 'react-day-picker': '10.0.2' },
    devDependencies: { esbuild: '^0.28.2' }
  };
  const theirs = {
    name: 'agy-powertools',
    version: '2.20.22',
    repository: { type: 'git', url: 'https://github.com/WhiteBr1ck/agy-powertools.git' },
    dependencies: { 'react-day-picker': '10.0.3' },
    devDependencies: { esbuild: '^0.28.2' },
    engines: { node: '>=22.13' }
  };
  const res = mergePackageManifest(ours, theirs, '1.3.1');
  assert.equal(res.depsChanged, true);
  assert.equal(res.merged.version, '1.3.1');
  assert.equal(res.merged.repository.url, ours.repository.url);
  assert.deepEqual(res.merged.dependencies, theirs.dependencies);
  assert.deepEqual(res.merged.engines, theirs.engines);
});

test('mergeUpdateManagerBootstrap unions WORKER_BOOTSTRAP_FILES lists only', () => {
  const conflicted = [
    'export const WORKER_BOOTSTRAP_FILES = [',
    '<<<<<<< HEAD',
    "  ...['atomic-fs','locales/codex-ui'].map(name=>'lib/'+name+'.mjs')",
    '=======',
    "  ...['atomic-fs','external-runtime-busy'].map(name=>'lib/'+name+'.mjs')",
    '>>>>>>> v2.20.22',
    '];'
  ].join('\n') + '\n';
  const resolved = mergeUpdateManagerBootstrap(conflicted);
  assert.equal(
    resolved,
    "export const WORKER_BOOTSTRAP_FILES = [\n  ...['atomic-fs','external-runtime-busy','locales/codex-ui'].map(name=>'lib/'+name+'.mjs')\n];\n"
  );
  assert.equal(mergeUpdateManagerBootstrap('<<<<<<< HEAD\nconst a = 1;\n=======\nconst a = 2;\n>>>>>>> x\n'), null);
});

test('updateUpstreamBadge and updateCodexDevUpstreamNote update upstream references cleanly', () => {
  const badge = '<a href="https://github.com/WhiteBr1ck/agy-powertools/releases/tag/v2.20.21"><img src="https://img.shields.io/badge/Upstream-v2.20.21-64748b" alt="Upstream v2.20.21" /></a>';
  assert.equal(
    updateUpstreamBadge(badge, 'v2.20.22'),
    '<a href="https://github.com/WhiteBr1ck/agy-powertools/releases/tag/v2.20.22"><img src="https://img.shields.io/badge/Upstream-v2.20.22-64748b" alt="Upstream v2.20.22" /></a>'
  );
  assert.equal(
    updateCodexDevUpstreamNote('当前版本 `v1.3.0`，集成上游 `v2.20.21`', 'v2.20.22'),
    '当前版本 `v1.3.0`，集成上游 `v2.20.22`'
  );
  assert.equal(checkBalancedDetails('<details><summary>a</summary></details>').ok, true);
  assert.equal(checkBalancedDetails('<details><summary>a</summary></details></details>').ok, false);
});
