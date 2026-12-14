# FGS interactive card

The printed code links directly to https://www.fernandezgrowthsystems.com/#review. Only the hostname changes for branch preview checks. No referral parameters, redirect service or frame uploads are involved. Do not put a branch address on a production card.

The homepage keeps its original form and host allowlist. The added entry links to /card/ for WebAR or /card/#examples to read immediately. Opening either page leaves the camera off. The static HTML includes all four examples. Start camera requests video in a click handler. Closing, switching away, leaving and rendering errors stop all tracks and remove the same-origin renderer. The current renderer uses the 1.2.5 MindAR controller and a Three.js WebGL2 scene. The worker is served as a separate local file for WebKit compatibility. No data is sent to a recognition service.

## Maintenance

- Deploy the existing site directory as usual. There is no build-time dependency. To regenerate the checked-in library bundles, run `sh scripts/card-vendor.sh` from the repository root. Keep lib/LICENSES.txt with the output.
- The canonical target is the horizontal QR side after trimming. The model uses a 700 × 400 image with the QR pattern blanked out. The displayed guide is the actual trimmed proof at 1008 × 576. The fern origin is the center of the mark at (102, 99) in that proof. Coordinates are measured from the top left.
- If the reverse changes, recompile the full trimmed target with the MindAR 1.2.5 image compiler, replace coast.mind and back.png together, and verify the mark position in fern.js. Recheck a physical proof. A change to the other face alone does not affect the target.
- WebAR requires HTTPS or localhost and the /card/* response headers. The inquiry form intentionally stays disabled on preview hosts. Never add the branch hostname to the form allowlist.
- Run `node --test tests/card.test.mjs` for the static checks. Verify permission denial, camera cancellation, removal and reacquisition, reduced motion and contact return on the actual HTTPS preview. A synthetic video pass alone does not verify printed stock, glare or mobile hardware.
