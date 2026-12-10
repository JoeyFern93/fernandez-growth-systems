import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const site = path => readFileSync(new URL('../site/' + path, import.meta.url), 'utf8');
const directory = site('tools.html');
const rules = site('_redirects').split(/\r?\n/).filter(line => line.startsWith('/'));
const origin = 'https://www.fernandezgrowthsystems.com';

test('the directory remains unlisted and all seven cards link directly', () => {
  const links = [...directory.matchAll(/class="tool-card" href="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(links.sort(), [
    '/gymnastics/', '/qr-code/', '/replay/', '/room-measure/', '/vault/', '/volleyball/',
    'https://sitereview.fernandezgrowthsystems.com/'
  ]);
  assert.doesNotMatch(site('index.html'), /href="\/tools\/?"/);
  assert.doesNotMatch(site('sitemap.xml'), /\/(tools|gymnastics|vault|qr-code|room-measure)(\/|<)/);
  assert.equal(rules.some(line => /^\/tools(?:\/?|\/\*)\s/.test(line)), false);
});

for (const [slug, id, file] of [
  ['gymnastics', '/tools/gymnastics/', 'app.webmanifest'],
  ['vault', '/', 'app.webmanifest'],
  ['room-measure', '/tools/room-measure', 'manifest.webmanifest'],
  ['qr-code', '/tools/qr-code/', 'manifest.webmanifest']
]) {
  test(slug + ' keeps its install ID, clean launch and direct redirects', () => {
    const path = '/' + slug + '/';
    const doc = site(slug + '/index.html');
    const manifest = JSON.parse(site(slug + '/' + file));
    assert.equal(new URL(manifest.id, origin).pathname, id);
    assert.equal(manifest.scope, path);
    assert.equal(manifest.start_url, path);
    assert.ok(doc.includes('rel="canonical" href="' + origin + path + '"'));
    assert.ok(doc.includes('data-tool-path="' + path + '"'));
    assert.match(doc, /name="robots" content="noindex/);
    for (const suffix of ['', '/', '/index.html', ...(slug === 'room-measure' ? ['.html'] : [])]) {
      assert.ok(rules.includes('/tools/' + slug + suffix + ' ' + path + ' 301'));
    }
  });
}

test('new Vault activation never deletes existing legacy or unrelated caches', async () => {
  const listeners = {};
  const deleted = [];
  const legacy = 'vault-pov-20261209-16';
  const stale = 'fgs-vault-root-previous';
  const self = {
    location: new URL(origin + '/vault/sw.js?build=17'),
    clients: {claim: async () => {}},
    addEventListener: (type, fn) => {listeners[type] = fn;}
  };
  const context = vm.createContext({URL, self, caches: {
    keys: async () => [legacy, stale, 'fgs-room-measure-1', 'fgs-replay-v18'],
    delete: async key => {deleted.push(key);}
  }});
  vm.runInContext(site('vault/sw.js'), context);
  assert.match(vm.runInContext('version',context), /^fgs-vault-root-/);
  let completion;
  listeners.activate({waitUntil: promise => {completion = promise;}});
  await completion;
  assert.deepEqual(deleted, [stale]);
  assert.doesNotMatch(site('tools/vault/sw.js'), /caches\.delete|\.unregister\(/);
});

test('public pages and tool controls never send a visitor to the directory', () => {
  const pages = ['index.html', 'qr-code/index.html', 'gymnastics/index.html',
    'vault/index.html', 'vault/app.js', 'room-measure/index.html', 'replay/index.html',
    'volleyball/index.html', '../apps/site-review/public/index.html'];
  for (const page of pages) {
    assert.doesNotMatch(site(page), /(?:href|data-tool-path)\s*=\s*['"](?:https?:\/\/[^/]+)?\/tools(?:\.html|\/)?(?:[?#][^'"]*)?['"]/i, page);
    assert.doesNotMatch(site(page), /All (?:FGS )?tools\b/i, page);
  }
  assert.doesNotMatch(site('assets/tool-install-v1.js'), /['"]\/tools(?:\.html)?['"]/);
  assert.match(directory, /name="referrer" content="no-referrer"/);
  assert.match(directory, /name="robots" content="noindex, nofollow/);
  assert.match(directory, /data-directory-scope="\/tools"/);
});
