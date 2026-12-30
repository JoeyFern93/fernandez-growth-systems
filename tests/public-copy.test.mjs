// Run with node --test tests/public-copy.test.mjs. Review the meaning of the copy as well.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = path => readFileSync(join(root, path), 'utf8');
function* files(directory) {
  for (const entry of readdirSync(join(root, directory), { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else if (path.endsWith('.html')) yield relative(root, join(root, path));
  }
}

const outdated = [
  /\b(?:Oceanside|Carlsbad|North County|Encinitas|Vista, CA)\b/i,
  /\b(?:gymnast\w*|WordPress|Wix|Shopify|HubSpot|Unity|Pipedrive|Mailchimp)\b/i,
  /\b(?:from my past work|more projects|project portfolio|past clients?|my background|case stud(?:y|ies)|I (?:built|handled|managed|led|reorganized)|owner-led businesses)\b/i,
  /\b(?:ad(?:s)? calculator|compare the same search|gate repair|property launch|world\s?wide)\b/i
];
const base = 'Based in San Diego County.';
const headline = 'I design, build and improve websites and software for businesses.';
test('FGS copy includes titles, labels, metadata, structured data and previews', () => {
  for (const path of [...files('site'), ...files('apps/site-review/public')]) {
    const source = read(path);
    // Exclude source code, embedded licenses and styles, while retaining structured data.
    const copy = source.replace(/<!--[\s\S]*?-->|<style\b[^>]*>[\s\S]*?<\/style>|<script\b(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/\s+/g, ' ');
    for (const pattern of outdated) assert.doesNotMatch(copy.match(pattern)?.[0] || '', pattern, path);
    for (const [,raw] of source.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const data = JSON.parse(raw);
      assert.ok(!JSON.stringify(data).includes('"areaServed"'), path);
    }
    const cleaned = copy.replace(base,'').replace('"name": "San Diego County, California"','');
    assert.equal(/San Diego/i.test(cleaned), false, path);
    if (path === 'site/index.html') assert.ok(copy.includes(base));
    if (['site/index.html','site/web-design.html'].includes(path)) assert.ok(copy.includes(headline), path);
    assert.ok(!copy.includes('fgs-examples.js') && !source.includes('data-inquiry-demo'), path);
  }
});

test('Live pages retain the founder without publishing the portrait', () => {
  assert.equal(existsSync(join(root, 'site/assets/joe-fernandez.png')), false);
  for (const path of files('site')) {
    assert.doesNotMatch(read(path), /joe-fernandez\.png|fs-photo/i, path);
  }
  const home = read('site/index.html');
  assert.match(home, /Joe Fernandez/);
  assert.match(home, /"jobTitle":\s*"Founder"/);
});

test('Each quote link names a selectable service, including general technology help', () => {
  const home = read('site/index.html');
  const services = [...home.matchAll(/<option data-choice="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(services).size, services.length);
  assert.ok(services.includes('technology') && services.includes('software'));
  const used = new Set();
  for (const file of readdirSync(join(root, 'site')).filter(f => f.endsWith('.html'))) {
    for (const [,key] of read('site/'+file).matchAll(/href="\/\?service=([^"]+)#review"/g)) {
      assert.ok(services.includes(key), file+' uses unknown service '+key);
      used.add(key);
    }
  }
  assert.deepEqual(used, new Set(services));
});
