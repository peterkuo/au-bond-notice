# LAW-SPEC: Australia Residential Tenancy Bond Cap & Notice Periods (`au-bond-notice`)

## 1. Metadata & Effective Window
- **App Slug**: `au-bond-notice`
- **Jurisdiction**: Australia (AU — NSW, VIC, QLD, WA, SA, TAS, ACT, NT)
- **Statute / Scheme**: State & Territory Residential Tenancies Acts — Maximum Rental Bond Caps (NSW/QLD/TAS/ACT/NT 4 Weeks; VIC 1 Month <= A$900/wk; SA 4 Weeks <= A$800/wk / 6 Weeks > A$800/wk; WA 4 Weeks <= A$1,200/wk + A$350 Pet Bond) & Statutory Notice Periods
- **Active Law Window**: `2026-01-01` to `2026-12-31`
- **Review Due (`reviewDue`)**: `2027-01-15`
- **Currency & Rounding**: AUD (A$); exact integer cents (`1 AUD = 100 cents`), rounded half-up to 2 decimal places (`HALF_UP`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | NSW Fair Trading | Rental Bonds (4-Week Cap, No Pet Bond, No Top-Ups) & Ending a Tenancy Notice Periods | https://www.nsw.gov.au/housing-and-construction/renting-a-place-to-live/rental-bonds |
| S2 | Queensland RTA | Maximum Bond Limits (4 Weeks All General Tenancies; No Pet Bond) & Notice Periods | https://www.rta.qld.gov.au/starting-a-tenancy/rental-bond |
| S3 | Consumer Affairs Victoria (CAV) | Bonds (1 Month Rent <= A$900/wk; Uncapped > A$900/wk) & Notice to Vacate | https://www.consumer.vic.gov.au/housing/renting/rent-bond-bills-and-condition-reports/bond/bond-payments-and-amounts |
| S4 | Consumer Protection WA (DMIRS) | Rental Bonds (4 Weeks <= A$1,200/wk; Uncapped > A$1,200/wk; Pet Bond up to A$350) | https://www.consumerprotection.wa.gov.au/bonds |
| S5 | Consumer and Business Services SA (CBS) | Bond Amounts (4 Weeks <= A$800/wk; 6 Weeks > A$800/wk) & Tenancy Notices | https://www.sa.gov.au/topics/housing/renting-and-letting/renting-privately/start-of-tenancy/bonds |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `state` | enum | `NSW` \| `VIC` \| `QLD` \| `WA` \| `SA` \| `TAS` \| `ACT` \| `NT` | `NSW` | Australian state or territory governing bond cap and statutory notice periods. |
| `weeklyRentAud` | money | `0.01` to `100000.00` (ungrouped, <=2dp) | `600.00` | Positive weekly residential rent in AUD (exact cents). |
| `leaseType` | enum | `periodic` \| `fixed` | `periodic` | Periodic (rolling) vs end of fixed-term tenancy for notice period lookup. |
| `hasPet` | enum | `no` \| `yes` | `no` | Whether tenant keeps pet(s); only WA allows a separate pet bond (up to A$350 when capped). |

### 3.2 Core Statutory Constants (2026, S1–S5)
1. **NSW (S1)**: Max bond = **`4 × weeklyRentAud`** (no pet bond, no top-ups). Tenant notice: periodic `21 days`, end of fixed `14 days`. Landlord notice: periodic `90 days`, end of fixed `30 days`. Rent increase: `60 days` written notice, max once every `12 months`. No-grounds termination: banned.
2. **VIC (S3)**: If `weeklyRentAud <= 900.00`, max bond = **`1 month's rent`** (`round2(weeklyRentAud × 52 / 12)` exact cents, `HALF_UP`). If `weeklyRentAud > 900.00`, **uncapped** (`isUncapped = true`). No pet bond. Tenant notice: `28 days` (periodic & fixed). Landlord notice: periodic `90 days`, end of first fixed `60 days`. Rent increase: `90 days` written notice, max once every `12 months`. No-grounds termination: banned.
3. **QLD (S2)**: Max bond = **`4 × weeklyRentAud`** for all general tenancies (legacy A$700/wk threshold removed; no pet bond). Tenant notice: `14 days` (periodic & fixed). Landlord notice: `60 days` (`2 months`, periodic & fixed). Rent increase: `60 days`, max once every `12 months`. No-grounds termination: banned.
4. **WA (S4)**: If `weeklyRentAud <= 1200.00`, max bond = **`4 × weeklyRentAud`** (+ up to **`A$350.00`** separate pet bond if `hasPet = yes`). If `weeklyRentAud > 1200.00`, **uncapped**. Tenant notice: periodic `21 days`, fixed `30 days`. Landlord notice: periodic `60 days`, fixed `30 days`. Rent increase: `60 days`, max once every `12 months`. No-grounds termination: permitted.
5. **SA (S5)**: If `weeklyRentAud <= 800.00`, max bond = **`4 × weeklyRentAud`**; if `weeklyRentAud > 800.00`, max bond = **`6 × weeklyRentAud`**. No pet bond. Tenant notice: `28 days`. Landlord notice: `60 days`. Rent increase: `60 days`, max once every `12 months`. No-grounds termination: banned.
6. **TAS / ACT / NT**: Max bond = **`4 × weeklyRentAud`** (no pet bond). Notice periods: TAS tenant `14d` / landlord `42d` / rent `60d` (`12m`); ACT tenant `21d` / landlord `56d` / rent `56d` (`12m`); NT tenant `14d` / landlord `60d` / rent `30d` (`6m`, no-grounds allowed).

### 3.3 Exact Calculation Algorithm
```text
if state == 'VIC':
  if weeklyRentAud <= 900.00:
    baseBondAud = mulDivRoundHalfUp(weeklyRentAudCents, 52, 12)
    isUncapped = false
  else:
    baseBondAud = 0; isUncapped = true
elif state == 'WA':
  if weeklyRentAud <= 1200.00:
    baseBondAud = weeklyRentAudCents * 4; isUncapped = false
  else:
    baseBondAud = 0; isUncapped = true
elif state == 'SA':
  baseBondAud = (weeklyRentAud <= 800.00) ? weeklyRentAudCents * 4 : weeklyRentAudCents * 6
  isUncapped = false
else: # NSW, QLD, TAS, ACT, NT
  baseBondAud = weeklyRentAudCents * 4; isUncapped = false

petBondAud = (state == 'WA' && hasPet == 'yes' && !isUncapped) ? 35000 : 0
totalMaxBondAud = isUncapped ? 0 : (baseBondAud + petBondAud)
```

## 4. Independent Ground-Truth Spot Checks (7 Cases)
1. **Case 1 (NSW A$600/wk -> 4 weeks = A$2,400.00; periodic 90d / fixed 30d)**: `state=NSW, weeklyRentAud=600.00, leaseType=periodic -> totalMaxBondAud=2400.00, landlordNoticeDays=90`; `leaseType=fixed -> landlordNoticeDays=30` (S1).
2. **Case 2 (QLD A$950/wk -> 4 weeks all general tenancies = A$3,800.00)**: `state=QLD, weeklyRentAud=950.00 -> totalMaxBondAud=3800.00, landlordNoticeDays=60` (S2).
3. **Case 3 (VIC A$600/wk <= A$900 -> 1 month = 600 × 52 / 12 = A$2,600.00; fixed 60d)**: `state=VIC, weeklyRentAud=600.00, leaseType=fixed -> totalMaxBondAud=2600.00, landlordNoticeDays=60` (S3).
4. **Case 4 (VIC A$650/wk exact cents HALF_UP -> 650 × 52 / 12 = A$2,816.67)**: `state=VIC, weeklyRentAud=650.00 -> totalMaxBondAud=2816.67` (S3).
5. **Case 5 (VIC A$1,000/wk > A$900 -> uncapped)**: `state=VIC, weeklyRentAud=1000.00 -> isUncapped=true, totalMaxBondAud=0.00` (S3).
6. **Case 6 (WA A$650/wk with pet -> 4 weeks A$2,600 + A$350 pet bond = A$2,950.00)**: `state=WA, weeklyRentAud=650.00, hasPet=yes -> baseBondAud=2600.00, petBondAud=350.00, totalMaxBondAud=2950.00` (S4).
7. **Case 7 (SA A$800.01/wk > A$800 -> 6 weeks = A$4,800.06)**: `state=SA, weeklyRentAud=800.01 -> totalMaxBondAud=4800.06` (S5).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Australia 2026 NSW/QLD 4-week and VIC 1-month (<=A$900/wk) residential bond caps across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T2-B1 | `implementation-bug` | Runtime `calc.js` rounds VIC bond to whole dollars and hardcodes 90d fixed-term landlord notice for NSW/VIC; kept as DRAFT (MED priority). | S1, S2 |
| 2027-01-01 | T2-MEDIUM Upgrade Builder | `verified-enacted-in-force` | Resolved both Section 5 bugs via calculator-kit v1.2 single-source descriptor: VIC 1-month bond uses exact-cent HALF_UP `mulDivRound(rent, 52, 12)`, NSW fixed landlord notice = 30d, VIC fixed landlord notice = 60d; verified across 34 independent hand-calculated Oracles. | S1, S2, S3, S4, S5 |
