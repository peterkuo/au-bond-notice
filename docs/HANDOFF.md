# HANDOFF — au-bond-notice

- **Status**: `PUBLISHED_UPGRADED_V1_2` (legacy published repo upgraded to `calculator-kit v1.2` / `v003`)
- **Updated**: `2027-01-01`
- **Shell**: `calculator-kit v1.1.0` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: [docs/LAW-SPEC.md](LAW-SPEC.md) — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Test Profile**: [tools/test-profile.json](../tools/test-profile.json) (`R219 confirmed v003`)
- **Hard Gates**: All 8/8 gates verified via `run-all-gates.mjs au-bond-notice`
- **T2-MEDIUM Statutory Fixes**:
  1. VIC 1-month bond (`<= A$900/wk`) now computes exact-cent `HALF_UP` `mulDivRound(weeklyRentAud, 52, 12)` (e.g., A$650/wk → A$2,816.67) instead of whole-dollar `Math.round`.
  2. NSW end-of-fixed-term landlord notice fixed to `30 days` (periodic remains `90 days`), and VIC end-of-first-fixed-term landlord notice fixed to `60 days` (periodic remains `90 days`).
- **Independent Jury 2.2 Audit**: **PASS — 97/100** (R1, `0 P0 / 0 P1 / 1 P2`).
