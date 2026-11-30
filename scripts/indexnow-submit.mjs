import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const {
  INDEXNOW_ENDPOINT,
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  MAX_URLS_PER_REQUEST,
  canonicalUrl,
  chunkList,
  keyFileIsLive,
  mapDiffToUrls,
  postIndexNow,
  urlIsLive,
} = require('../lib/indexnow.js');

function log(entry) {
  const row = { ts: new Date().toISOString(), ...entry };
  delete row.key;
  delete row.body;
  process.stdout.write(`${JSON.stringify(row)}\n`);
}

function isZeroSha(value) {
  return !value || /^0+$/.test(String(value).trim());
}

function gitDiff(before, after) {
  return execFileSync('git', ['diff', '--name-status', before, after], {
    encoding: 'utf8',
  });
}

function resolveDiff() {
  if (process.env.INDEXNOW_DIFF != null) return process.env.INDEXNOW_DIFF;
  const event = process.env.INDEXNOW_EVENT || '';
  const before = process.env.INDEXNOW_BEFORE || '';
  const after = process.env.GITHUB_SHA || 'HEAD';
  if (event === 'workflow_dispatch') {
    try {
      return gitDiff('HEAD~1', 'HEAD');
    } catch {
      return '';
    }
  }
  if (isZeroSha(before)) {
    log({ event: 'skip', result: 'no_parent_commit', submitted: 0 });
    return null;
  }
  return gitDiff(before, after);
}

function manualChanges() {
  const raw = process.env.INDEXNOW_URLS || '';
  if (!raw.trim()) return null;
  const requested = raw.split(/[\s,]+/).map((item) => item.trim()).filter(Boolean);
  const changeType = process.env.INDEXNOW_CHANGE_TYPE || 'modified';
  if (!['added', 'modified', 'deleted'].includes(changeType)) {
    throw new Error('INDEXNOW_CHANGE_TYPE must be added, modified, or deleted');
  }
  const submissions = [];
  const rejected = [];
  for (const item of requested) {
    const canonical = canonicalUrl(item);
    if (!canonical.ok) {
      rejected.push({ url: item, reason: canonical.reason });
      continue;
    }
    submissions.push({ url: canonical.url, changeType });
  }
  return { submissions, rejected };
}

async function readLive(url) {
  const response = await fetch(url, { redirect: 'manual' });
  const body = await response.text();
  return {
    status: response.status,
    body,
    commitHeader: response.headers.get('x-commit-sha') || '',
  };
}

async function waitFor(label, check) {
  if (process.env.INDEXNOW_SKIP_WAIT === '1') return { ok: true, skipped: true };
  const timeoutMs = Number(process.env.INDEXNOW_POLL_TIMEOUT_MS || 12 * 60 * 1000);
  const intervalMs = Number(process.env.INDEXNOW_POLL_INTERVAL_MS || 15000);
  const started = Date.now();
  let last = { ok: false };
  while (Date.now() - started <= timeoutMs) {
    try {
      last = await check();
    } catch (error) {
      last = { ok: false, error: 'network' };
    }
    if (last.ok) return last;
    log({
      event: 'wait',
      target: label,
      httpStatus: last.status || 0,
      result: 'pending',
    });
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }
  return last;
}

async function main() {
  const manual = manualChanges();
  let submissions = [];
  if (manual) {
    for (const item of manual.rejected) {
      log({ event: 'reject', url: item.url, result: item.reason });
    }
    if (manual.rejected.length) {
      log({ event: 'skip', result: 'rejected_url', submitted: 0 });
      process.exitCode = 1;
      return;
    }
    submissions = manual.submissions;
  } else {
    const diff = resolveDiff();
    if (diff == null) {
      process.exitCode = 0;
      return;
    }
    const mapped = mapDiffToUrls(diff);
    submissions = mapped.submissions;
    const skipReasons = {};
    for (const item of mapped.skipped) {
      skipReasons[item.reason] = (skipReasons[item.reason] || 0) + 1;
    }
    if (Object.keys(skipReasons).length) {
      log({ event: 'map', result: 'skipped_files', reasons: skipReasons });
    }
  }

  const unique = [];
  const seen = new Set();
  for (const item of submissions) {
    if (seen.has(item.url)) continue;
    seen.add(item.url);
    unique.push(item);
  }

  if (!unique.length) {
    log({ event: 'skip', result: 'no_public_url_changes', submitted: 0 });
    return;
  }

  const expectedCommit = process.env.GITHUB_SHA || '';
  const keyLive = await waitFor(INDEXNOW_KEY_LOCATION, async () => {
    const probe = await readLive(INDEXNOW_KEY_LOCATION);
    return {
      ok: keyFileIsLive({
        status: probe.status,
        body: probe.body,
        key: INDEXNOW_KEY,
        commitHeader: probe.commitHeader,
        expectedCommit,
      }),
      status: probe.status,
    };
  });
  if (!keyLive.ok) {
    log({ event: 'wait', target: 'key', result: 'timeout', httpStatus: keyLive.status || 0 });
    process.exitCode = 1;
    return;
  }
  log({
    event: 'wait',
    target: 'key',
    result: keyLive.skipped ? 'skipped' : 'live',
    httpStatus: keyLive.skipped ? 0 : 200,
  });

  const ready = [];
  for (const item of unique) {
    const live = await waitFor(item.url, async () => {
      const probe = await readLive(item.url);
      return {
        ok: urlIsLive({
          status: probe.status,
          changeType: item.changeType,
          commitHeader: probe.commitHeader,
          expectedCommit,
        }),
        status: probe.status,
      };
    });
    log({
      event: 'wait',
      url: item.url,
      changeType: item.changeType,
      httpStatus: live.status || 0,
      result: live.skipped ? 'skipped' : live.ok ? 'live' : 'timeout',
    });
    if (!live.ok) {
      process.exitCode = 1;
      return;
    }
    ready.push(item);
  }

  if (process.env.INDEXNOW_DRY_RUN === '1') {
    for (const item of ready) {
      log({ event: 'dry-run', url: item.url, changeType: item.changeType, result: 'not_submitted' });
    }
    log({ event: 'skip', result: 'dry_run', submitted: 0, candidates: ready.length });
    return;
  }

  let submitted = 0;
  for (const batch of chunkList(ready, MAX_URLS_PER_REQUEST)) {
    const result = await postIndexNow({
      urlList: batch.map((item) => item.url),
      endpoint: INDEXNOW_ENDPOINT,
      fetchImpl: fetch,
      sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
    });
    for (const attempt of result.attempts) log(attempt);
    for (const item of batch) {
      const finalAttempt = result.attempts[result.attempts.length - 1];
      log({
        event: 'notify',
        url: item.url,
        changeType: item.changeType,
        httpStatus: result.status,
        attempt: finalAttempt ? finalAttempt.attempt : 0,
        result: result.ok ? 'accepted' : 'rejected',
      });
    }
    if (!result.ok) {
      process.exitCode = 1;
      return;
    }
    submitted += batch.length;
  }
  log({ event: 'done', result: 'accepted', submitted });
}

main().catch((error) => {
  log({ event: 'error', result: 'failed', message: error && error.message ? error.message : 'failed' });
  process.exitCode = 1;
});
