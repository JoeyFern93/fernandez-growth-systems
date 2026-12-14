#!/bin/sh
# Offline-at-runtime dependencies. Run manually from the repository root with Node 22+.
set -eu
out="$PWD/site/card/lib"
mkdir -p "$out"
build=$(mktemp -d)
cd "$build"
npm pack mind-ar@1.2.5 --silent
echo 'e14a0f6e1bdd85beb757d72354999a967efcaaac2fc9a036ce1852ea2d6c5193  mind-ar-1.2.5.tgz' | sha256sum -c -
tar xzf mind-ar-1.2.5.tgz
npm install --ignore-scripts --no-audit --no-fund esbuild@0.28.2 three@0.187.0
node --input-type=module - "$out" <<'JS'
import {readFileSync,writeFileSync} from 'node:fs';
import {build} from 'esbuild';
const out = process.argv[2];
const dir = 'package/dist/';
const source = readFileSync(dir+'controller-mGt1s8dJ.js','utf8');
// The stock inline worker revokes its URL immediately. Avoid the WebKit load race
// and allow a strict worker-src policy by serving the same bytes from this origin.
const code = Buffer.from(source.match(/const IC = "([^"]+)"/)[1],'base64');
if (!code.toString().includes('trackUpdateDone')) throw Error('Unexpected worker');
writeFileSync(out+'/match.js',code);
const modified = source.replace(/const IC = "[\s\S]*?\nconst O5 = /,
  'function A5(){return new Worker(new URL("./match.js",import.meta.url))}\nconst O5 = ')
  .replace(/, GC = "[\s\S]*?\nclass DY extends LY/,
    ';\nfunction WY(){throw Error("Compile the image target offline")}\nclass DY extends LY');
if (modified.includes('revokeObjectURL(')) throw Error('Worker transformation failed');
writeFileSync(dir+'controller-fgs.js',modified);
const modules = {
  tracker: 'export { C as Controller } from "./package/dist/controller-fgs.js"',
  drawing: 'export { PerspectiveCamera, WebGLRenderer, Scene, Group, BufferGeometry, Float32BufferAttribute, Mesh, DoubleSide, MeshLambertMaterial, HemisphereLight, DirectionalLight, Matrix4, Vector3, CatmullRomCurve3, TubeGeometry, MeshBasicMaterial } from "three"'
};
for (const [file,contents] of Object.entries(modules)) {
  await build({stdin:{contents,resolveDir:process.cwd()}, outfile:out+'/'+file+'.js',
    format:'esm',bundle:true,minify:true,legalComments:'eof',target:'es2020',
    packages:file==='tracker'?'external':'bundle'});
}
JS
echo "Static files built in $out. Keep the license notices alongside the bundles."
