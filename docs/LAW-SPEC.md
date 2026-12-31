# LAW-SPEC: Australia Residential Tenancy Bond Cap & Notice Periods (`au-bond-notice`)

## 1. Metadata & Effective Window
- **App Slug**: `au-bond-notice`
- **Jurisdiction**: Australia (AU — NSW Fair Trading, Consumer Affairs Victoria, QLD RTA)
- **Statute / Scheme**: State Residential Tenancies Acts — Maximum Rental Bond Caps (NSW/QLD 4 Weeks; VIC 1 Month <= A$900/wk) & Statutory Notice Periods
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: AUD (A$); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | NSW Fair Trading | Rental Bonds (4-Week Cap, No Pet Bond, No Top-Ups) & Ending a Tenancy Notice Periods | https://www.nsw.gov.au/housing-and-construction/renting-a-place-to-live/rental-bonds |
| S2 | Queensland RTA & Consumer Affairs Victoria | Maximum Bond Limits (QLD 4 Weeks All General Tenancies; VIC 1 Month <= A$900/wk) | https://www.rta.qld.gov.au/starting-a-tenancy/rental-bond |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `state` | enum | `NSW` \| `VIC` \| `QLD` | `NSW` | Australian state governing bond cap and notice periods. |
| `weeklyRentAud` | number | `> 0` | `600` | Weekly residential rent in AUD. |

### 3.2 Core Statutory Constants (2026, S1, S2)
1. **NSW**: Max bond = **`4 × weeklyRentAud`** (no pet bond, no top-ups). Landlord notice: periodic `90 days`, end of fixed `30 days`.
2. **QLD**: Max bond = **`4 × weeklyRentAud`** for all general tenancies (legacy A$700/wk threshold removed; no pet bond). Landlord notice: `2 months` (`60 days`).
3. **VIC**: If `weeklyRentAud <= 900`, max bond = **`1 month's rent`** (`round2(weeklyRentAud * 52 / 12)`). If `weeklyRentAud > 900`, no statutory cap. Landlord notice: end of first fixed `60 days`.

### 3.3 Exact Calculation Algorithm
```text
if state in ('NSW', 'QLD'):
  maxBondAud = round2(weeklyRentAud * 4)
elif state == 'VIC':
  maxBondAud = (weeklyRentAud <= 900) ? round2(weeklyRentAud * 52 / 12) : null
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (NSW A$600/wk -> 4 weeks = A$2,400)**: `state=NSW, weeklyRentAud=600, maxBondAud=2400` (S1).
2. **Case 2 (QLD A$950/wk -> 4 weeks all general tenancies = A$3,800)**: `state=QLD, weeklyRentAud=950, maxBondAud=3800` (S2).
3. **Case 3 (VIC A$600/wk <= A$900 -> 1 month = 600 × 52 / 12 = A$2,600)**: `state=VIC, weeklyRentAud=600, maxBondAud=2600` (S2).
4. **Case 4 (NSW A$1,000/wk -> 4 weeks = A$4,000)**: `state=NSW, weeklyRentAud=1000, maxBondAud=4000` (S1).
5. **Case 5 (VIC A$1,000/wk > A$900 -> uncapped)**: `state=VIC, weeklyRentAud=1000, uncapped=true` (S2).

## 5. Uncertainties & Open Questions
- **Runtime MISMATCH (MED)**: NSW/QLD 4-week and VIC 1-month <=A$900/wk bond caps pass all 5 spot checks, but VIC 1-month bond uses whole-dollar `Math.round` (`calc.js:338`) instead of `round2`, and NSW/VIC `landlordFixedDays` hardcodes 90d (`calc.js:28,58`) vs 30d NSW / 60d VIC.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Australia 2026 NSW/QLD 4-week and VIC 1-month (<=A$900/wk) residential bond caps across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T2-B1 | `implementation-bug` | Runtime `calc.js` rounds VIC bond to whole dollars and hardcodes 90d fixed-term landlord notice for NSW/VIC; kept as DRAFT (MED priority). | S1, S2 |
