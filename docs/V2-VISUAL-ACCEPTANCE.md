# V2.0 visual acceptance — owner-approved reference

Status: current generic button dashboard rejected by owner on 2026-12-17. Functional CI success is not visual acceptance. Reference: approved 2026-12-16 concept, `Interface BMW M Cockpit Plus em Destaque.png` (owner's image library). Do not reinterpret it as a generic settings screen.

## Required dashboard

- Fullscreen 1920 × 720, premium dark glass, crisp BMW M blue/red highlights and a slim header. No dominant checker/carbon background or repetitive text-only buttons.
- Left navigation with distinct icons and luminous selected state: Home, DKOMBI, HUD, Multimedia, BMW Functions, Themes & Skins, Settings. Keep configurable navigation and native BACK.
- Driving Experience hero with a BMW G31 Touring visual, xDrive / Hybrid identification and blue/red diagonal highlights. Use a properly licensed, owner-approved asset, not a generic vehicle.
- Live digital speed and gear, HV charge and EV range for PHEV. Never use mock data as real telemetry; show unavailable states where signals are not verified. The reference's 78%, 25 km and 0 km/h are illustrative only.
- Three graphical preview cards: DKOMBI, HUD and Multimedia, using actual renderer/metadata where available; clearly label illustration or unavailable values. Preserve original media functionality and known FullView limitations.
- Bottom customizable quick actions with distinct icons: Driving Profiles, AVAS, FullView, active skin, shortcuts. Unavailable BMW functions must be clearly disabled, not simulated as working. Retain all previously supported settings and map modes in practical submenus.

## Mandatory master image (clarification 17 December 2026)

The owner's uploaded image, `Resultado da análise 1.webp`, is the sole visual master. M_Tube is not a visual reference, nor are its fonts, skins, buttons or design system a requirement. Do not copy its visual style. The 1672 × 941 reference is composed for the actual 1920 × 720 MGU using independent, undistorted artwork and native clickable elements. Use the original reference's composition, colors, hierarchy, rail and five bottom tiles. Existing BMW touch ownership remains intact.

The static car, gauge ring and example DKOMBI/HUD artwork are crops of the approved reference; the gauge's sample speed, unit and gear have been removed from the asset and are rendered as live data. The dashboard reads the existing signal model and explicitly identifies simulation. The DKOMBI/HUD tiles are labeled examples; editors continue to use actual available renderer layers. Media uses the original available cover; unverified playback commands, driving profile changes and AVAS writes must not be presented as working. The default theme is M Performance. Older alternative skins and settings remain selectable.

## Acceptance gate

Render the actual candidate code at 1920 × 720 for Home, DKOMBI editor, HUD editor, Multimedia, BMW Functions, themes and menus. Compare these renders against the approved concept, including layout, typography, graphical content, visual hierarchy and focus. A static generated concept, hand-drawn approximation or passing unit test is not evidence that the actual app matches. Do not publish or present a package as approved until the owner approves the real rendered UI and all required functional qualification passes. Hardware tests remain separate.
