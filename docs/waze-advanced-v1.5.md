# M_Cockpit Plus V1.5.0 — candidate
No release, tag, main merge or M_STORE publication until owner approves parked vehicle tests.
## Integration
Reuse official Maps on Cluster control and profile APIs, pinned to the installed compatible release (not moving upstream main). Preserve GPL notices.
- Map: native, central and FullView; existing zoom and margins.
- DKOMBI/HUD: official display selection, HUD width and offsets, keep-shown only where supported.
- Profiles: official SessionManager read and confirmWrite guards; no duplicate background profile writer.
- Phone: official Android Auto and CarPlay status and supported density/card controls.
- Patches: use official can* guards, explicit confirmation, parked-only operations, no direct root file writes.
- Diagnostics: actual socket status, refused commands, pending activation and recovery.
## Qualification
Test native fallback, BACK stack, skins, menu routes, disconnected and unsupported services, profile changes, refusal and timeout, no writes on page open. Preserve factory warnings and renderer ownership. Build SDK-free private workflow artifact only. Owner tests before release.
