# FGS card preview

Serve the site directory as static files over HTTPS or localhost. The QR goes to
https://www.fernandezgrowthsystems.com/#review on the public site. On a preview
origin append /#review by hand. The existing form's hostname allowlist intentionally
disables it on preview origins. Never add a preview host to that allowlist.

The contact entry is outside the form. /card/ explains the camera request and
/card/#examples opens the same four examples without starting the camera.
Keep the WebAR permission and policy scoped to /card/* in site/_headers.
The parent stops tracks on exit, hides, navigation and errors. A disposable
same-origin frame contains the tracker, worker and WebGL scene. The only assets
needed for tracking are local. Do not add analytics or frame export here.

## Target and rendering

The input is the left 532 by 560 pixels of the 980 by 560 trim render of the
shared back at 280 dpi. Exclude the QR and its surround. The JF leaf origin is
(132, 457) in target pixels from the bottom left. If the artwork changes, replace
the guide, recompile the target and check that anchor. With MindAR 1.2.5 use
Compiler.compileImageTargets([canvas], callback) on a canvas cropped to these
dimensions, then write Compiler.exportData() as fern.mind. Keep the size check in
camera.js in sync. Validate a real proof before committing to stock or finish.

The page uses the WebGL projection and image pose directly.
No hit-test, plane placement, microphone, native WebXR session or external tracker.
The 4:3 tracking crop and display crop must match after rotation. The 3D fern
is built in fern.js, with leaf folds and a curved spine. Reduced motion draws
its final shape immediately. The story and controls are HTML outside the frame.

## Dependency

The local image controller is the browser build from mind-ar@1.2.5 (MIT).
The upstream module also includes TensorFlow.js, with copyright notices in
the emitted module and the Apache 2.0 license in vendor. WebKit can fail to
load the upstream Blob worker before its URL gets revoked. The build script
moves the matching worker into a same-origin static file and excludes the
offline-only compiler worker. The site needs no build command. To reproduce
the checked-in files, start at the repository root and use a temporary directory.

```sh
tracker_script="$PWD/scripts/build-card-tracker.mjs"
cd "$(mktemp -d)"
npm pack mind-ar@1.2.5
tar -xzf mind-ar-1.2.5.tgz
npm install --no-save esbuild@0.28.2
node "$tracker_script"
```

## Release checks

Use /#review on the deployed preview. Check Email Joe, Save contact, the WebAR
explanation and the camera-free link. Grant permission only from Start camera.
Frame the QR side and try covering the QR, then covering the illustration and
text. Move the card, lose it and bring it back. Confirm the stem stays attached,
the steps appear and the topic buttons stay still. Repeat with permission denied,
slow assets, WebGL disabled, reduced motion, after rotation, and after switching
apps. Check the browser's camera indicator is off after Close or Contact Joe.
The print URL goes to the existing live contact section until an approved release.
Do not submit the production form during QA.

For repeatable browser checks install Python Playwright and its browsers in a test
environment and run tests/fern-card.py against the preview as shown in its header.
It feeds the guide through a canvas stream and checks both negative and positive
recognition, loss, reacquisition, teardown, denial and the camera-free path.
