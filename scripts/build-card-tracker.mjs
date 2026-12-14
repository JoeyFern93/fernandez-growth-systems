// Run from a temporary directory containing the extracted mind-ar 1.2.5
// tarball under package/ and esbuild 0.28.2 under node_modules/.
import {readFileSync,writeFileSync,copyFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const output=fileURLToPath(new URL('../site/card/vendor/',import.meta.url));
const src='package/dist/controller-mGt1s8dJ.js';
const upstream=readFileSync(src,'utf8');
const worker=upstream.match(/const IC = "([A-Za-z0-9+/=]+)", Kg/);
if(!worker || !upstream.includes('function A5(n)') || !upstream.includes('class DY extends LY')) {
  throw Error('Expected the browser distribution of mind-ar 1.2.5');
}
// Vite revokes its Blob URL before WebKit loads the matching worker.
// Preserve that worker byte-for-byte and give it a static same-origin URL.
// The runtime never compiles targets, so omit the separate compiler worker.
writeFileSync(output+'match-1.2.5.js',Buffer.from(worker[1],'base64'));
const patched=upstream.slice(0,worker.index) +
  'function A5(){return new Worker(new URL("./match-1.2.5.js",import.meta.url))}\n' +
  upstream.slice(upstream.indexOf('const O5 ='),upstream.indexOf('}, GC = "')) +
  '};\nfunction WY(){throw Error("Compile targets offline")}\n' +
  upstream.slice(upstream.indexOf('class DY extends LY'));
writeFileSync('package/dist/fgs-controller.js',patched);
writeFileSync('vendor.js',"export { C as Controller } from './package/dist/fgs-controller.js';");
const js=execFileSync(resolve('node_modules/.bin/esbuild'),['vendor.js','--bundle','--minify',
  '--legal-comments=eof','--packages=external','--format=esm','--target=safari15,chrome95'],
  {encoding:'utf8',maxBuffer:4*1024*1024});
writeFileSync(output+'mindar-1.2.5.js',js.replace(/[ \t]+$/gm,''));
copyFileSync('package/LICENSE',output+'MindAR-LICENSE.txt');
