import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const STABLE_TAG_RE = /^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const MIDDLE_DOT_RE = /[·•‧・]/;

export function parseStableVersion(value) {
  const m = STABLE_TAG_RE.exec(String(value || '').trim());
  if (!m) return null;
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

export function compareStableTags(a, b) {
  const pa = parseStableVersion(a);
  const pb = parseStableVersion(b);
  if (!pa || !pb) return 0;
  for (let i = 0; i < 3; i++) {
    if (pa[i] !== pb[i]) return pa[i] - pb[i];
  }
  return 0;
}

export function pickLatestStableTag(tags) {
  const stable = [...new Set(tags)].filter(t => STABLE_TAG_RE.test(t));
  if (!stable.length) return '';
  stable.sort(compareStableTags);
  return stable.at(-1);
}

export function bumpPatchVersion(version) {
  const m = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.exec(String(version || '').trim());
  if (!m) throw new Error(`无效版本号: ${version}`);
  return `${m[1]}.${m[2]}.${Number(m[3]) + 1}`;
}

function stableJsonEqual(a, b) {
  return JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
}

export function mergePackageManifest(ours, theirs, nextVersion) {
  const merged = { ...ours, version: nextVersion };
  let depsChanged = false;
  for (const key of ['dependencies', 'devDependencies', 'optionalDependencies', 'engines', 'overrides']) {
    if (theirs && Object.hasOwn(theirs, key)) {
      if (!stableJsonEqual(ours?.[key], theirs[key])) {
        merged[key] = theirs[key];
        if (key !== 'engines') depsChanged = true;
      }
    } else if (key !== 'engines' && ours && Object.hasOwn(ours, key) && theirs) {
      delete merged[key];
      depsChanged = true;
    }
  }
  return { merged, depsChanged };
}

export function updateUpstreamBadge(markdown, upstreamTag) {
  const cleanTag = upstreamTag.startsWith('v') ? upstreamTag : `v${upstreamTag}`;
  return String(markdown || '').replace(
    /https:\/\/github\.com\/WhiteBr1ck\/agy-powertools\/releases\/tag\/v[\d.]+/g,
    `https://github.com/WhiteBr1ck/agy-powertools/releases/tag/${cleanTag}`
  ).replace(
    /https:\/\/img\.shields\.io\/badge\/Upstream-v[\d.]+-64748b/g,
    `https://img.shields.io/badge/Upstream-${cleanTag}-64748b`
  ).replace(
    /alt="Upstream v[\d.]+"/g,
    `alt="Upstream ${cleanTag}"`
  );
}

export function updateCodexDevUpstreamNote(markdown, upstreamTag) {
  const cleanTag = upstreamTag.startsWith('v') ? upstreamTag : `v${upstreamTag}`;
  return String(markdown || '').replace(
    /(集成上游\s+`?)v[\d.]+(`?)/,
    `$1${cleanTag}$2`
  );
}

function parseBootstrapMjsList(content) {
  const m = /\.\.\.\[([^\]]+)\]\.map\(name\s*=>\s*'lib\/'\s*\+\s*name\s*\+\s*'\.mjs'\)/.exec(content);
  if (!m) return null;
  const items = [];
  for (const token of m[1].matchAll(/'([^']+)'/g)) items.push(token[1]);
  return { full: m[0], start: m.index, end: m.index + m[0].length, items };
}

export function mergeUpdateManagerBootstrap(baseContent, oursContent, theirsContent) {
  // Only auto-resolve when the sole difference between ours and theirs in conflict hunks
  // is the WORKER_BOOTSTRAP_FILES `.mjs` module list.
  const conflictRe = /<<<<<<< [^\n]*\n([\s\S]*?)=======\n([\s\S]*?)>>>>>>> [^\n]*\n/g;
  let count = 0;
  let ok = true;
  const resolved = baseContent.replace(conflictRe, (_, oursBlock, theirsBlock) => {
    count += 1;
    const o = parseBootstrapMjsList(oursBlock);
    const t = parseBootstrapMjsList(theirsBlock);
    if (!o || !t) {
      ok = false;
      return _;
    }
    const prefixO = oursBlock.slice(0, o.start);
    const suffixO = oursBlock.slice(o.end);
    const prefixT = theirsBlock.slice(0, t.start);
    const suffixT = theirsBlock.slice(t.end);
    if (prefixO !== prefixT || suffixO !== suffixT) {
      ok = false;
      return _;
    }
    const union = [...t.items];
    for (const item of o.items) {
      if (!union.includes(item)) union.push(item);
    }
    const listStr = union.map(name => `'${name}'`).join(',');
    return `${prefixT}...[${listStr}].map(name=>'lib/'+name+'.mjs')${suffixT}`;
  });
  if (!ok || count === 0) return null;
  if (/^(<{7}|={7}|>{7}) /m.test(resolved)) return null;
  return resolved;
}

export function checkBalancedDetails(markdown) {
  const opens = (String(markdown || '').match(/<details\b/gi) || []).length;
  const closes = (String(markdown || '').match(/<\/details>/gi) || []).length;
  return { ok: opens === closes, opens, closes };
}

function git(cwd, args, opts = {}) {
  return execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    ...opts
  }).trim();
}

function tryGit(cwd, args) {
  try {
    return { ok: true, out: git(cwd, args) };
  } catch (error) {
    return { ok: false, out: String(error.stdout || '').trim(), err: String(error.stderr || error.message || '').trim() };
  }
}

function readJsonFromRef(cwd, refPath) {
  const res = tryGit(cwd, ['show', refPath]);
  if (!res.ok) return null;
  try {
    return JSON.parse(res.out);
  } catch {
    return null;
  }
}

function isAncestor(cwd, ref) {
  return tryGit(cwd, ['merge-base', '--is-ancestor', ref, 'HEAD']).ok;
}

function readCurrentUpstreamTag(cwd) {
  const readmePath = join(cwd, 'README.md');
  if (!existsSync(readmePath)) return '';
  const m = /Upstream-(v[\d.]+)-64748b/.exec(readFileSync(readmePath, 'utf8'));
  return m ? m[1] : '';
}

function writeJsonFile(filePath, data) {
  writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function appendGithubOutput(key, value) {
  const outputPath = process.env.GITHUB_OUTPUT;
  if (!outputPath) return;
  writeFileSync(outputPath, `${key}=${String(value ?? '').replace(/[\r\n]/g, ' ')}\n`, { flag: 'a' });
}

function writeGithubSummary(lines) {
  const summaryPath = process.env.GITHUB_STEP_SUMMARY;
  if (!summaryPath) return;
  writeFileSync(summaryPath, `${lines.join('\n')}\n`, { flag: 'a' });
}

function hasMergeHead(cwd) {
  return existsSync(join(cwd, '.git', 'MERGE_HEAD')) || tryGit(cwd, ['rev-parse', '-q', '--verify', 'MERGE_HEAD']).ok;
}

function listUnmerged(cwd) {
  const out = git(cwd, ['diff', '--name-only', '--diff-filter=U']);
  return out ? out.split('\n').map(s => s.trim()).filter(Boolean) : [];
}

function updateLockfileVersion(cwd, nextVersion) {
  const lockPath = join(cwd, 'package-lock.json');
  if (!existsSync(lockPath)) return;
  const lock = JSON.parse(readFileSync(lockPath, 'utf8'));
  lock.version = nextVersion;
  if (lock.packages && lock.packages['']) {
    lock.packages[''].version = nextVersion;
  }
  writeJsonFile(lockPath, lock);
}

function validateCodexDocs(cwd) {
  const issues = [];
  for (const rel of ['README.md', 'README_EN.md']) {
    const full = join(cwd, rel);
    if (!existsSync(full)) continue;
    const text = readFileSync(full, 'utf8');
    const details = checkBalancedDetails(text);
    if (!details.ok) issues.push(`${rel}: <details> 标签不配对 (${details.opens}/${details.closes})`);
    if (MIDDLE_DOT_RE.test(text)) issues.push(`${rel}: 存在禁止的中点字符`);
  }
  return issues;
}

function syntaxCheckChangedJs(cwd) {
  const changed = git(cwd, ['diff', '--cached', '--name-only', '--diff-filter=ACM']);
  if (!changed) return [];
  const files = changed.split('\n').filter(f => /\.(mjs|js|cjs)$/.test(f) && existsSync(join(cwd, f)));
  const errors = [];
  for (const rel of files) {
    try {
      execFileSync(process.execPath, ['--check', join(cwd, rel)], { stdio: ['ignore', 'pipe', 'pipe'] });
    } catch (err) {
      errors.push(`${rel}: ${String(err.stderr || err.message).trim().slice(0, 200)}`);
    }
  }
  return errors;
}

function resolvePredictableFiles(cwd, targetRef, nextVersion, targetTag = targetRef) {
  const oursPkg = readJsonFromRef(cwd, 'HEAD:package.json') || JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'));
  const theirsPkg = readJsonFromRef(cwd, `${targetRef}:package.json`);
  const { merged: mergedPkg, depsChanged } = mergePackageManifest(oursPkg, theirsPkg, nextVersion);

  const oursPlugin = readJsonFromRef(cwd, 'HEAD:plugin.json') || JSON.parse(readFileSync(join(cwd, 'plugin.json'), 'utf8'));
  const oursSidecar = readJsonFromRef(cwd, 'HEAD:sidecars/inspector/sidecar.json')
    || JSON.parse(readFileSync(join(cwd, 'sidecars/inspector/sidecar.json'), 'utf8'));

  // Always preserve our fork identity and metadata.
  for (const rel of ['project.json', 'README.md', 'README_EN.md']) {
    if (tryGit(cwd, ['checkout', '--ours', '--', rel]).ok) {
      git(cwd, ['add', '--', rel]);
    }
  }

  writeJsonFile(join(cwd, 'package.json'), mergedPkg);
  git(cwd, ['add', '--', 'package.json']);

  const mergedPlugin = { ...oursPlugin, version: nextVersion };
  writeJsonFile(join(cwd, 'plugin.json'), mergedPlugin);
  git(cwd, ['add', '--', 'plugin.json']);

  const mergedSidecar = {
    ...oursSidecar,
    env: { ...(oursSidecar.env || {}), AGY_POWERTOOLS_VERSION: nextVersion }
  };
  writeJsonFile(join(cwd, 'sidecars/inspector/sidecar.json'), mergedSidecar);
  git(cwd, ['add', '--', 'sidecars/inspector/sidecar.json']);

  if (depsChanged) {
    // Take upstream lockfile as base before regenerating with `npm install --package-lock-only`.
    tryGit(cwd, ['checkout', '--theirs', '--', 'package-lock.json']);
  } else {
    tryGit(cwd, ['checkout', '--ours', '--', 'package-lock.json']);
  }
  if (existsSync(join(cwd, 'package-lock.json'))) {
    try {
      updateLockfileVersion(cwd, nextVersion);
    } catch {
      // Lockfile will be regenerated cleanly if deps changed or unparseable conflict markers remain.
    }
    git(cwd, ['add', '--', 'package-lock.json']);
  }

  for (const rel of ['README.md', 'README_EN.md']) {
    const full = join(cwd, rel);
    if (!existsSync(full)) continue;
    const updated = updateUpstreamBadge(readFileSync(full, 'utf8'), targetTag);
    writeFileSync(full, updated, 'utf8');
    git(cwd, ['add', '--', rel]);
  }

  const devDoc = join(cwd, 'docs/CODEX_DEV.md');
  if (existsSync(devDoc)) {
    const updated = updateCodexDevUpstreamNote(readFileSync(devDoc, 'utf8'), targetTag);
    writeFileSync(devDoc, updated, 'utf8');
    git(cwd, ['add', '--', 'docs/CODEX_DEV.md']);
  }

  // Handle predictable WORKER_BOOTSTRAP_FILES union conflict in lib/update-manager.mjs.
  const unmergedBefore = listUnmerged(cwd);
  if (unmergedBefore.includes('lib/update-manager.mjs')) {
    const full = join(cwd, 'lib/update-manager.mjs');
    const conflicted = readFileSync(full, 'utf8');
    const resolved = mergeUpdateManagerBootstrap(conflicted, '', '');
    if (resolved) {
      writeFileSync(full, resolved, 'utf8');
      git(cwd, ['add', '--', 'lib/update-manager.mjs']);
    }
  }

  return { depsChanged };
}

function parseArgs(argv) {
  const args = { mode: 'check', tag: '', remote: 'upstream' };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--check') args.mode = 'check';
    else if (a === '--apply') args.mode = 'apply';
    else if (a === '--tag' && argv[i + 1]) args.tag = argv[++i];
    else if (a === '--remote' && argv[i + 1]) args.remote = argv[++i];
    else if (a === '--help') args.mode = 'help';
  }
  return args;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.mode === 'help') {
    console.log('Usage: node scripts/merge-upstream.mjs [--check | --apply] [--tag vX.Y.Z] [--remote upstream]');
    return;
  }
  const cwd = resolve(process.cwd());
  const pkg = JSON.parse(readFileSync(join(cwd, 'package.json'), 'utf8'));
  const currentVersion = pkg.version;
  const currentUpstream = readCurrentUpstreamTag(cwd);

  // Read tags from dedicated refs/upstream-tags/* when available (never clobbering fork v1.x tags).
  const upstreamTagRefs = tryGit(cwd, ['for-each-ref', '--format=%(refname:short)', 'refs/upstream-tags/']);
  let upstreamTags = [];
  let refPrefix = '';
  if (upstreamTagRefs.ok && upstreamTagRefs.out) {
    upstreamTags = upstreamTagRefs.out
      .split('\n')
      .map(s => s.trim().replace(/^upstream-tags\//, ''))
      .filter(t => STABLE_TAG_RE.test(t));
    refPrefix = 'refs/upstream-tags/';
  } else {
    const tagsRaw = git(cwd, ['tag', '-l', 'v*']);
    const allTags = tagsRaw ? tagsRaw.split('\n').map(s => s.trim()).filter(Boolean) : [];
    const upstreamMainExists = tryGit(cwd, ['rev-parse', '-q', '--verify', `refs/remotes/${args.remote}/main`]).ok;
    upstreamTags = upstreamMainExists
      ? allTags.filter(t => STABLE_TAG_RE.test(t) && tryGit(cwd, ['merge-base', '--is-ancestor', t, `refs/remotes/${args.remote}/main`]).ok)
      : allTags.filter(t => STABLE_TAG_RE.test(t));
  }

  const targetTag = args.tag || pickLatestStableTag(upstreamTags);
  const targetRef = args.tag
    ? (tryGit(cwd, ['rev-parse', '-q', '--verify', `refs/upstream-tags/${targetTag}`]).ok ? `refs/upstream-tags/${targetTag}` : targetTag)
    : `${refPrefix}${targetTag}`;
  if (!targetTag || !STABLE_TAG_RE.test(targetTag)) {
    const payload = { status: 'no-upstream-tag', hasUpdate: false, currentVersion, currentUpstream };
    console.log(JSON.stringify(payload, null, 2));
    appendGithubOutput('has_update', 'false');
    return;
  }

  const alreadyMerged = isAncestor(cwd, targetRef);
  if (alreadyMerged) {
    const payload = { status: 'up-to-date', hasUpdate: false, latestTag: targetTag, currentVersion, currentUpstream };
    console.log(JSON.stringify(payload, null, 2));
    appendGithubOutput('has_update', 'false');
    appendGithubOutput('latest_tag', targetTag);
    return;
  }

  const nextVersion = bumpPatchVersion(currentVersion);
  if (args.mode === 'check') {
    const payload = { status: 'update-available', hasUpdate: true, latestTag: targetTag, currentVersion, nextVersion, currentUpstream };
    console.log(JSON.stringify(payload, null, 2));
    appendGithubOutput('has_update', 'true');
    appendGithubOutput('latest_tag', targetTag);
    appendGithubOutput('current_version', currentVersion);
    appendGithubOutput('next_version', nextVersion);
    return;
  }

  if (git(cwd, ['status', '--porcelain'])) {
    throw new Error('工作区存在未提交改动，拒绝自动合并。');
  }

  const mergeRes = tryGit(cwd, ['merge', '--no-commit', '--no-ff', targetRef]);
  const { depsChanged } = resolvePredictableFiles(cwd, targetRef, nextVersion, targetTag);
  const remainingConflicts = listUnmerged(cwd);

  if (remainingConflicts.length > 0 || (!mergeRes.ok && !hasMergeHead(cwd))) {
    if (hasMergeHead(cwd)) tryGit(cwd, ['merge', '--abort']);
    const payload = {
      status: 'conflict',
      latestTag: targetTag,
      currentVersion,
      nextVersion,
      conflicts: remainingConflicts,
      error: remainingConflicts.length ? '' : (mergeRes.err || mergeRes.out)
    };
    console.error(JSON.stringify(payload, null, 2));
    writeGithubSummary([
      `### 上游自动同步暂停（需要人工处理冲突）`,
      `- 目标上游版本：${targetTag}`,
      `- 当前定制版本：v${currentVersion}`,
      `- 冲突文件：${remainingConflicts.length ? remainingConflicts.map(f => `\`${f}\``).join('、') : '未知合并错误'}`,
      `- 安全策略：未改动 \`main\`，也未发布新版本，你本机的 Codex 增强版继续正常使用。`,
      `- 建议处理：在本地运行 \`bash scripts/sync-upstream.sh\` 解决冲突后推送。`
    ]);
    process.exit(2);
  }

  const docIssues = validateCodexDocs(cwd);
  const syntaxErrors = syntaxCheckChangedJs(cwd);
  if (docIssues.length || syntaxErrors.length) {
    if (hasMergeHead(cwd)) tryGit(cwd, ['merge', '--abort']);
    const issues = [...docIssues, ...syntaxErrors];
    console.error(JSON.stringify({ status: 'validation-failed', latestTag: targetTag, issues }, null, 2));
    writeGithubSummary([
      `### 上游自动同步未通过静态校验`,
      `- 目标上游版本：${targetTag}`,
      ...issues.map(i => `- ${i}`),
      `- 安全策略：已中止合并，未改动 \`main\`。`
    ]);
    process.exit(3);
  }

  const payload = {
    status: 'merged',
    latestTag: targetTag,
    currentVersion,
    nextVersion,
    depsChanged
  };
  console.log(JSON.stringify(payload, null, 2));
  appendGithubOutput('merged', 'true');
  appendGithubOutput('latest_tag', targetTag);
  appendGithubOutput('next_version', nextVersion);
  appendGithubOutput('deps_changed', depsChanged ? 'true' : 'false');
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isMain) {
  try {
    main();
  } catch (err) {
    console.error(err?.message || err);
    process.exit(1);
  }
}
