# V2.0 visual acceptance — owner-approved reference

Status: current generic button dashboard rejected by owner on 2026-12-17. Functional CI success is not visual acceptance. Reference: approved 2026-12-16 concept, `Interface BMW M Cockpit Plus em Destaque.png` (owner's image library). Do not reinterpret it as a generic settings screen.

## Required dashboard

- Fullscreen 1920 × 720, premium dark glass, crisp BMW M blue/red highlights and a slim header. No dominant checker/carbon background or repetitive text-only buttons.
- Left navigation with distinct icons and luminous selected state: Home, DKOMBI, HUD, Multimedia, BMW Functions, Themes & Skins, Settings. Keep configurable navigation and native BACK.
- Driving Experience hero with a BMW G31 Touring visual, xDrive / Hybrid identification and blue/red diagonal highlights. Use a properly licensed, owner-approved asset, not a generic vehicle.
- Live digital speed and gear, HV charge and EV range for PHEV. Never use mock data as real telemetry; show unavailable states where signals are not verified. The reference's 78%, 25 km and 0 km/h are illustrative only.
- Three graphical preview cards: DKOMBI, HUD and Multimedia, using actual renderer/metadata where available; clearly label illustration or unavailable values. Preserve original media functionality and known FullView limitations.
- Bottom customizable quick actions with distinct icons: Driving Profiles, AVAS, FullView, active skin, shortcuts. Unavailable BMW functions must be clearly disabled, not simulated as working. Retain all previously supported settings and map modes in practical submenus.

## Shared M_Tube design system

Read `apps/m_tube/screen.js`, `m-theme.js`, `carbon-texture.js` and the renderer in the M_Tube repository at a verified revision. Reuse compatible rendering primitives, material previews, focus treatments, fonts, icon geometry and fullscreen layout locally in M_Cockpit Plus. Do not modify M_Tube or its frozen Alpha 3. Preserve native ownership, warning visibility, navigation, vehicle signal behavior and existing protections.

## Acceptance gate

Render the actual candidate code at 1920 × 720 for Home, DKOMBI editor, HUD editor, Multimedia, BMW Functions, themes and menus. Compare these renders against the approved concept, including layout, typography, graphical content, visual hierarchy and focus. A static generated concept, hand-drawn approximation or passing unit test is not evidence that the actual app matches. Do not publish or present a package as approved until the owner approves the real rendered UI and all required functional qualification passes. Hardware tests remain separate.
