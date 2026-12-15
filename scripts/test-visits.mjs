import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import vm from 'node:vm';

// The footer visitor count in script.js, run in a stand-in page with a fake fetch:
// these tests never contact visits.apoorvdarshan.com.
const root = new URL('../', import.meta.url);
const script = readFileSync(new URL('script.js', root), 'utf8');
const API = 'https://visits.apoorvdarshan.com/v1/pcm-notes';
const today = '2026-12-15';

function page({ protocol = 'https:', hostname = 'pcm-notes.apoorvdarshan.com', stored, blocked = false,
  reply = { ok: true, body: { site: 'pcm-notes', visits: 1234 } } } = {}) {
  const slot = { hidden: true, textContent: '' };
  const store = new Map(stored ? [['visit-day', stored]] : []);
  const requests = [];
  const storage = (action) => (...args) => {
    if (blocked) throw new Error('storage blocked');
    return action(...args);
  };
  const context = vm.createContext({
    location: { protocol, hostname },
    localStorage: { getItem: storage((key) => store.get(key) ?? null), setItem: storage((key, value) => store.set(key, value)) },
    document: { addEventListener() {}, querySelectorAll: (selector) => (selector === '[data-visit-count]' ? [slot] : []) },
    fetch: async (url, { method }) => {
      requests.push(`${method} ${url}`);
      if (reply instanceof Error) throw reply;
      return { ok: reply.ok, json: async () => reply.body };
    },
  });
  vm.runInContext(script, context);
  return { context, slot, store, requests, load: () => context.loadVisits(context.showVisits, today) };
}

test('counts a browser once a day, then only reads the count', async () => {
  const p = page({ stored: '2026-12-14' });
  await p.load();
  assert.deepEqual(p.requests, [`POST ${API}`]);
  assert.equal(p.store.get('visit-day'), today);
  assert.deepEqual({ ...p.slot }, { hidden: false, textContent: ' · 1,234\u00a0visitors' });
  await p.load();
  assert.deepEqual(p.requests, [`POST ${API}`, `GET ${API}`]);
});

test('only reads the count when storage is blocked', async () => {
  const p = page({ blocked: true });
  await p.load();
  assert.deepEqual(p.requests, [`GET ${API}`]);
  assert.equal(p.slot.hidden, false);
});

for (const [name, reply] of [
  ['an unknown site', { ok: false, body: { error: 'unknown site' } }],
  ['a zero count', { ok: true, body: { site: 'pcm-notes', visits: 0 } }],
  ['a count that is not a number', { ok: true, body: { site: 'pcm-notes', visits: '12' } }],
  ['an empty body', { ok: true, body: null }],
  ['a network failure', new Error('offline')],
]) {
  test(`shows nothing for ${name}`, async () => {
    const p = page({ reply });
    await p.load();
    assert.deepEqual({ ...p.slot }, { hidden: true, textContent: '' });
    assert.equal(p.store.has('visit-day'), false);
  });
}

test('never runs outside the deployed site', async () => {
  for (const where of [{ hostname: 'localhost' }, { hostname: '127.0.0.1' }, { protocol: 'http:' }, { protocol: 'file:', hostname: '' }]) {
    const p = page(where);
    await p.load();
    assert.deepEqual(p.requests, [], JSON.stringify(where));
  }
});

test('labels the count in words', () => {
  const { context } = page();
  assert.equal(context.formatVisits(1), '1\u00a0visitor');
  assert.equal(context.formatVisits(2173), '2,173\u00a0visitors');
});

test('every page footer has a hidden slot for the count', () => {
  const pages = readdirSync(root).filter((name) => name.endsWith('.html'));
  assert.equal(pages.length, 7);
  for (const name of pages) {
    const footer = readFileSync(new URL(name, root), 'utf8').match(/<footer class="site-footer">[\s\S]*?<\/footer>/)?.[0] ?? '';
    assert.match(footer, /<p>[^<]*<span data-current-year>\d+<\/span>[^<]*<span data-visit-count hidden><\/span><\/p>/, name);
  }
});