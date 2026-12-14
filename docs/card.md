# FGS interactive card

Use https://www.fernandezgrowthsystems.com/connect/ for release after approval and a successful live scan. Until that route is published, use only the paper proof that encodes https://preview-fgs-webar-card.fernandez-growth-systems.pages.dev/connect/ for tests. Never send the preview code to a printer for a production run. Retire earlier proofs targeting the homepage.

The QR goes directly to a dedicated, script-free contact page with email, vCard download, the existing inquiry form link, View in AR and View without camera. The homepage, form and host allowlist are unchanged. The form link intentionally goes to the live www host. Keep tests there read-only. Both viewing paths return to /connect/ via Contact Joe.

The optional /card/ route offers WebAR. The /card/#examples link opens the same examples without a camera. Opening either page leaves the camera off. The static HTML includes all four examples. Start camera requests video in a click handler. Closing, switching away, leaving and rendering errors stop all tracks and remove the same-origin renderer. The current renderer uses the 1.2.5 MindAR controller and a Three.js WebGL2 scene. The worker is served as a separate local file for WebKit compatibility. No data is sent to a recognition service.

## Maintenance

- Deploy the existing site directory as usual. There is no build-time dependency. To regenerate the checked-in library bundles, run `sh scripts/card-vendor.sh` from the repository root. Keep lib/LICENSES.txt with the output.
- The canonical target is the horizontal QR side after trimming. The model uses a 700 × 400 image with the QR pattern blanked out. The guide shows the 1008 × 576 trimmed proof. The pages.dev host displays back-preview.png. The business domain displays back.png. Only the QR pattern differs. The fern origin is the center of the mark at (102, 99) in that proof. Coordinates are measured from the top left.
- If any artwork outside the QR pattern changes, recompile the full trimmed target with the MindAR 1.2.5 image compiler, replace coast.mind and both guide images together, and verify the mark position in fern.js. Recheck a physical proof. A change to the other face alone does not affect the target.
- WebAR requires HTTPS or localhost and the /card/* response headers. The inquiry form intentionally stays disabled on preview hosts. Never add the branch hostname to the form allowlist.
- Run `node --test tests/card.test.mjs` for the static checks. Verify permission denial, camera cancellation, removal and reacquisition, reduced motion and contact return on the actual HTTPS preview. A synthetic video pass alone does not verify printed stock, glare or mobile hardware.
