const test = require('node:test');
const assert = require('node:assert/strict');
const { captureFirstTouch, readFirstTouch, LOCAL_KEY } = require('./attribution');

function memoryStore(initial) {
  const data = { ...initial };
  return {
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
    },
    setItem(key, value) {
      data[key] = value;
    },
    dump: data,
  };
}

test('first landing stores campaign and gclid and a later landing does not replace them', () => {
  const local = memoryStore();
  const session = memoryStore();
  const first = captureFirstTouch('?utm_source=Apollo&utm_medium=cpc&gclid=AbC_123&utm_campaign=UK', local, session);
  assert.equal(first.utm_source, 'apollo');
  assert.equal(first.utm_medium, 'cpc');
  assert.equal(first.utm_campaign, 'uk');
  assert.equal(first.gclid, 'AbC_123');

  const second = captureFirstTouch('?utm_source=newsletter&gclid=ZZZ&utm_term=noc', local, session);
  assert.equal(second.utm_source, 'apollo');
  assert.equal(second.gclid, 'AbC_123');
  assert.equal(second.utm_term, 'noc');
  assert.equal(readFirstTouch(local, memoryStore()).utm_source, 'apollo');
  assert.ok(local.dump[LOCAL_KEY].includes('apollo'));
});

test('drops an email-like click id and keeps a stored value when storage is already set', () => {
  const local = memoryStore({ [LOCAL_KEY]: JSON.stringify({ utm_source: 'linkedin', gclid: 'keep-me' }) });
  const session = memoryStore();
  const stored = captureFirstTouch('?utm_source=a@b.com&gclid=bad id', local, session);
  assert.equal(stored.utm_source, 'linkedin');
  assert.equal(stored.gclid, 'keep-me');
});
