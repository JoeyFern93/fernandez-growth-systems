import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = name => readFileSync(new URL('../site/' + name, import.meta.url), 'utf8');

test('the optional card route is separate from the inquiry form', () => {
  const home = read('index.html');
  const section = home.slice(home.indexOf('id="review"'), home.indexOf('<form class="review-form"'));
  assert.match(section, /href="\/card\/"/);
  assert.match(section, /href="\/card\/#examples"/);
  assert.match(section, /href="mailto:joe@fernandezgrowthsystems.com"/);
  assert.doesNotMatch(home, /getUserMedia|coast\.mind|card\/lib\//);
  assert.match(home, /id="review-form"[^>]*data-inquiry-transport="ajax-only"/);
  assert.match(read('assets/inquiry-config.js'), /"allowedHosts":\s*\[\s*"www\.fernandezgrowthsystems\.com"\s*\]/);
});

test('four equivalent examples are readable without the renderer or JS', () => {
  const page = read('card/index.html');
  const ids = [...page.matchAll(/aria-controls="(\w+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size,4);
  for (const id of ids) {
    const article = page.split('<article id="'+id+'">')[1].split('</article>')[0];
    assert.deepEqual([...article.matchAll(/<dt>([^<]+)<\/dt>/g)].map(m=>m[1]),
      ['Find the problem','Build the fix','Check that it works']);
  }
  assert.match(page, /href="\/#review">Contact Joe/);
  assert.doesNotMatch(page, /<iframe|lib\/|<video|<form/);
});

test('the home route stays camera-free and the card allows only same-origin workers', () => {
  const headers = read('_headers');
  assert.match(headers, /\n\/\r?\n  Permissions-Policy: camera=\(\)/);
  const card = headers.split('/card/*')[1].split(/\r?\n\r?\n/)[0];
  assert.match(card, /camera=\(self\), microphone=\(\), geolocation=\(\)/);
  assert.match(card, /worker-src 'self'; connect-src 'self';/);
  assert.match(card, /form-action 'none'/);
});
