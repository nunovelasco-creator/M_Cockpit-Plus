# M_Cockpit Plus — V1.0.0 (development candidate)

Independent GPL-licensed fork of [Hyperionism/idrive7-cockpit-plus v0.9.29](https://github.com/Hyperionism/idrive7-cockpit-plus/releases/tag/v0.9.29), commit `8459ae5f1b70a024cd96aac607f3f5432899b3e4`. No dependency on or modification of other custom apps.

## V1.0.0 changes

- New app identity and reversible M carbon/graphite media-art frame (Cluster → Multimedia & album art → Media card: M carbon / graphite style). Disable this option to restore the upstream media artwork styling. The original 176×176 artwork pixels are preserved.
- Media diagnostics show source beside Art OK / No Art. The cover receiver and decoder remain unchanged; missing Android Auto covers are not yet fixed.
- Desktop bench styling in graphite/carbon with raised controls.
- Native cluster navigation, HUD, BC cycling, speed/warnings, diagnostic signals, services, pinned native components and upstream licenses remain unchanged. The internal app ID intentionally remains `id7_cockpit_plus` to avoid concurrent copies claiming the same overlay. This is a replacement, not a second installed app.
- Source on main is a development candidate, NOT a verified MGU Store release. Build, CI and parked vehicle verification are required. The upstream Release workflow remains manual/tag-triggered; a fork may require enabling GitHub Actions. Do not mix competing component sources.
- Full carbon native menu redesign, Portuguese localization, original media card + FullView coexistence and live cover-acquisition fixes are not implemented yet.

## Organized parameter menus

- General: activation, display target, language, vehicle, units, warning thresholds, alert previews and demo.
- Cluster: seven groups — Map & FullView, Navigation & ETA, Speedometer, Multimedia & album art, BC cards & vehicle health, Instruments & vehicle data, Widget position studio. Charging status remains automatic.
- HUD: navigation, headway, three information lines and position editor.
- Diagnostics: original live telemetry and media source diagnostics.

All formerly exposed setting keys and their defaults are preserved, with no duplicated keys; no changes to signal definitions or render-layer priority. Native menu layout is maintained for BMW compatibility.

## Verification

Run the upstream test suite plus `node test/m_media_style_test.js`. See [upstream documentation](docs/UPSTREAM-README.md). Backup configuration and test stationary; do not use a custom overlay if any factory speed, gear, warnings or safety indicator is obscured. Never uninstall mgu-store or mgu-deploy.

Original credits, licenses and notices are retained; this fork is independent, not an official BMW product.
