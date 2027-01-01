'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "au-bond-notice",
  "revision": "1.1.0",
  "mode": "production",
  "templates": [
    "A",
    "B"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "AU",
    "jurisdiction": "Australia (NSW, VIC, QLD, WA, SA, TAS, ACT, NT)",
    "taxYear": 2026,
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "NSW Fair Trading, Consumer Affairs Victoria, RTA Queensland, Consumer Protection WA, CBS South Australia, CBOS Tasmania, Access Canberra & NT Consumer Affairs",
    "officialUrl": "https://www.nsw.gov.au/housing-and-construction/renting-a-place-to-live/rental-bonds",
    "checkedAt": "2027-01-01",
    "timeZone": "Australia/Sydney",
    "sources": [
      "NSW Fair Trading — Rental Bonds (4-week cap, no pet bond) & Ending a Tenancy Notice Periods (periodic 90d, end of fixed 30d).",
      "Consumer Affairs Victoria — Bonds (1 month = 52/12 exact cents <= A$900/wk; uncapped > A$900/wk) & Notice to Vacate (end of first fixed 60d).",
      "Queensland RTA — Maximum Bond Limits (4 weeks all general tenancies; 2 months / 60 days notice).",
      "Consumer Protection WA — Rental Bonds (4 weeks <= A$1,200/wk, uncapped > A$1,200/wk, up to A$350 pet bond).",
      "CBS South Australia — Bond Amounts (4 weeks <= A$800/wk, 6 weeks > A$800/wk)."
    ],
    "exclusions": [
      "Does not cover commercial, retail, boarding/rooming house, or short-stay holiday accommodation bonds.",
      "Does not calculate breach, rent-arrears, domestic violence, or hardship special termination notice windows."
    ],
    "assumptions": [
      "All AUD amounts are computed in exact integer cents (1 AUD = 100 cents) with HALF_UP rounding to 2 decimal places.",
      "VIC 1-month bond cap uses exact statutory formula round2(weeklyRentAud * 52 / 12) when weekly rent <= A$900.00."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "au-bond-notice-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "au2026"
    }
  ],
  "format": {
    "currency": "AUD",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "state",
      "type": "enum",
      "options": [
        "NSW",
        "VIC",
        "QLD",
        "WA",
        "SA",
        "TAS",
        "ACT",
        "NT"
      ],
      "default": "NSW",
      "privacy": "private",
      "required": true
    },
    {
      "id": "weeklyRentAud",
      "type": "money",
      "min": "1",
      "max": "10000000",
      "default": "600.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "leaseType",
      "type": "enum",
      "options": [
        "periodic",
        "fixed"
      ],
      "default": "periodic",
      "privacy": "private",
      "required": true
    },
    {
      "id": "hasPet",
      "type": "enum",
      "options": [
        "no",
        "yes"
      ],
      "default": "no",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "au2026": {
      "zero": "0",
      "one": "1",
      "two": "2",
      "three": "3",
      "four": "4",
      "six": "6",
      "twelve": "12",
      "fiftyTwo": "52",
      "validStateTable": {
        "NSW": "1",
        "VIC": "1",
        "QLD": "1",
        "WA": "1",
        "SA": "1",
        "TAS": "1",
        "ACT": "1",
        "NT": "1"
      },
      "validLeaseTable": {
        "periodic": "1",
        "fixed": "1"
      },
      "isFixedTable": {
        "periodic": "0",
        "fixed": "1"
      },
      "validPetTable": {
        "no": "1",
        "yes": "1"
      },
      "hasPetFlagTable": {
        "no": "0",
        "yes": "1"
      },
      "isMonthFormulaTable": {
        "NSW": "0",
        "VIC": "1",
        "QLD": "0",
        "WA": "0",
        "SA": "0",
        "TAS": "0",
        "ACT": "0",
        "NT": "0"
      },
      "highRentThresholdTable": {
        "NSW": "0",
        "VIC": "90000",
        "QLD": "0",
        "WA": "120000",
        "SA": "80000",
        "TAS": "0",
        "ACT": "0",
        "NT": "0"
      },
      "highRentModeTable": {
        "NSW": "0",
        "VIC": "2",
        "QLD": "0",
        "WA": "2",
        "SA": "1",
        "TAS": "0",
        "ACT": "0",
        "NT": "0"
      },
      "petBondMaxTable": {
        "NSW": "0",
        "VIC": "0",
        "QLD": "0",
        "WA": "35000",
        "SA": "0",
        "TAS": "0",
        "ACT": "0",
        "NT": "0"
      },
      "tenantPeriodicDaysTable": {
        "NSW": "21",
        "VIC": "28",
        "QLD": "14",
        "WA": "21",
        "SA": "28",
        "TAS": "14",
        "ACT": "21",
        "NT": "14"
      },
      "tenantFixedDaysTable": {
        "NSW": "14",
        "VIC": "28",
        "QLD": "14",
        "WA": "30",
        "SA": "28",
        "TAS": "14",
        "ACT": "21",
        "NT": "14"
      },
      "landlordPeriodicDaysTable": {
        "NSW": "90",
        "VIC": "90",
        "QLD": "60",
        "WA": "60",
        "SA": "60",
        "TAS": "42",
        "ACT": "56",
        "NT": "60"
      },
      "landlordFixedDaysTable": {
        "NSW": "30",
        "VIC": "60",
        "QLD": "60",
        "WA": "30",
        "SA": "60",
        "TAS": "42",
        "ACT": "56",
        "NT": "60"
      },
      "rentNoticeDaysTable": {
        "NSW": "60",
        "VIC": "90",
        "QLD": "60",
        "WA": "60",
        "SA": "60",
        "TAS": "60",
        "ACT": "56",
        "NT": "30"
      },
      "rentFreqMonthsTable": {
        "NSW": "12",
        "VIC": "12",
        "QLD": "12",
        "WA": "12",
        "SA": "12",
        "TAS": "12",
        "ACT": "12",
        "NT": "6"
      },
      "noGroundsAllowedTable": {
        "NSW": "0",
        "VIC": "0",
        "QLD": "0",
        "WA": "1",
        "SA": "0",
        "TAS": "0",
        "ACT": "0",
        "NT": "1"
      }
    }
  },
  "nodes": [
    {
      "id": "guardRent",
      "op": "round.clamp",
      "args": [
        "$in.weeklyRentAud"
      ],
      "hardMin": "1",
      "hardMax": "10000000",
      "errorField": "weeklyRentAud"
    },
    {
      "id": "stateValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validStateTable",
        "$in.state"
      ]
    },
    {
      "id": "guardState",
      "op": "round.clamp",
      "args": [
        "$n.stateValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "state"
    },
    {
      "id": "leaseValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validLeaseTable",
        "$in.leaseType"
      ]
    },
    {
      "id": "guardLease",
      "op": "round.clamp",
      "args": [
        "$n.leaseValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "leaseType"
    },
    {
      "id": "petValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validPetTable",
        "$in.hasPet"
      ]
    },
    {
      "id": "guardPet",
      "op": "round.clamp",
      "args": [
        "$n.petValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "hasPet"
    },
    {
      "id": "highRentThreshold",
      "op": "lookup.exact",
      "args": [
        "$p.highRentThresholdTable",
        "$in.state"
      ],
      "requires": [
        "$n.guardState",
        "$n.guardRent"
      ]
    },
    {
      "id": "highRentMode",
      "op": "lookup.exact",
      "args": [
        "$p.highRentModeTable",
        "$in.state"
      ],
      "requires": [
        "$n.guardState"
      ]
    },
    {
      "id": "hasHighRentThreshold",
      "op": "logic.gt",
      "args": [
        "$n.highRentThreshold",
        "$p.zero"
      ]
    },
    {
      "id": "exceedsThreshold",
      "op": "logic.gt",
      "args": [
        "$in.weeklyRentAud",
        "$n.highRentThreshold"
      ]
    },
    {
      "id": "isHighRentTier",
      "op": "logic.and",
      "args": [
        "$n.hasHighRentThreshold",
        "$n.exceedsThreshold"
      ]
    },
    {
      "id": "isUncappedMode",
      "op": "logic.eq",
      "args": [
        "$n.highRentMode",
        "$p.two"
      ]
    },
    {
      "id": "isSixWeekMode",
      "op": "logic.eq",
      "args": [
        "$n.highRentMode",
        "$p.one"
      ]
    },
    {
      "id": "isUncapped",
      "op": "logic.and",
      "args": [
        "$n.isHighRentTier",
        "$n.isUncappedMode"
      ]
    },
    {
      "id": "isSixWeekCap",
      "op": "logic.and",
      "args": [
        "$n.isHighRentTier",
        "$n.isSixWeekMode"
      ]
    },
    {
      "id": "isMonthFormulaRaw",
      "op": "lookup.exact",
      "args": [
        "$p.isMonthFormulaTable",
        "$in.state"
      ],
      "requires": [
        "$n.guardState"
      ]
    },
    {
      "id": "isMonthFormula",
      "op": "logic.eq",
      "args": [
        "$n.isMonthFormulaRaw",
        "$p.one"
      ]
    },
    {
      "id": "fourWeeksBond",
      "op": "math.mul",
      "args": [
        "$in.weeklyRentAud",
        "$p.four"
      ],
      "requires": [
        "$n.guardRent"
      ]
    },
    {
      "id": "sixWeeksBond",
      "op": "math.mul",
      "args": [
        "$in.weeklyRentAud",
        "$p.six"
      ],
      "requires": [
        "$n.guardRent"
      ]
    },
    {
      "id": "oneMonthBond",
      "op": "math.mulDivRound",
      "args": [
        "$in.weeklyRentAud",
        "$p.fiftyTwo",
        "$p.twelve"
      ],
      "requires": [
        "$n.guardRent"
      ]
    },
    {
      "id": "standardOrMonthBond",
      "op": "logic.if",
      "args": [
        "$n.isMonthFormula",
        "$n.oneMonthBond",
        "$n.fourWeeksBond"
      ]
    },
    {
      "id": "cappedBond",
      "op": "logic.if",
      "args": [
        "$n.isSixWeekCap",
        "$n.sixWeeksBond",
        "$n.standardOrMonthBond"
      ]
    },
    {
      "id": "baseBondAudRaw",
      "op": "logic.if",
      "args": [
        "$n.isUncapped",
        "$p.zero",
        "$n.cappedBond"
      ]
    },
    {
      "id": "baseBondAud",
      "op": "math.add",
      "args": [
        "$n.baseBondAudRaw",
        "$p.zero"
      ]
    },
    {
      "id": "tierStandardOrMonth",
      "op": "logic.if",
      "args": [
        "$n.isMonthFormula",
        "$p.two",
        "$p.one"
      ]
    },
    {
      "id": "tierCapped",
      "op": "logic.if",
      "args": [
        "$n.isSixWeekCap",
        "$p.three",
        "$n.tierStandardOrMonth"
      ]
    },
    {
      "id": "bondTierCodeRaw",
      "op": "logic.if",
      "args": [
        "$n.isUncapped",
        "$p.four",
        "$n.tierCapped"
      ]
    },
    {
      "id": "bondTierCode",
      "op": "math.add",
      "args": [
        "$n.bondTierCodeRaw",
        "$p.zero"
      ]
    },
    {
      "id": "hasPetRaw",
      "op": "lookup.exact",
      "args": [
        "$p.hasPetFlagTable",
        "$in.hasPet"
      ],
      "requires": [
        "$n.guardPet"
      ]
    },
    {
      "id": "hasPetBool",
      "op": "logic.eq",
      "args": [
        "$n.hasPetRaw",
        "$p.one"
      ]
    },
    {
      "id": "notUncapped",
      "op": "logic.not",
      "args": [
        "$n.isUncapped"
      ]
    },
    {
      "id": "petEligible",
      "op": "logic.and",
      "args": [
        "$n.hasPetBool",
        "$n.notUncapped"
      ]
    },
    {
      "id": "statePetBondMax",
      "op": "lookup.exact",
      "args": [
        "$p.petBondMaxTable",
        "$in.state"
      ],
      "requires": [
        "$n.guardState"
      ]
    },
    {
      "id": "petBondAudRaw",
      "op": "logic.if",
      "args": [
        "$n.petEligible",
        "$n.statePetBondMax",
        "$p.zero"
      ]
    },
    {
      "id": "petBondAud",
      "op": "math.add",
      "args": [
        "$n.petBondAudRaw",
        "$p.zero"
      ]
    },
    {
      "id": "totalMaxBondAud",
      "op": "math.add",
      "args": [
        "$n.baseBondAud",
        "$n.petBondAud"
      ]
    },
    {
      "id": "isFixedRaw",
      "op": "lookup.exact",
      "args": [
        "$p.isFixedTable",
        "$in.leaseType"
      ],
      "requires": [
        "$n.guardLease"
      ]
    },
    {
      "id": "isFixedBool",
      "op": "logic.eq",
      "args": [
        "$n.isFixedRaw",
        "$p.one"
      ]
    },
    {
      "id": "tenantPeriodicDays",
      "op": "lookup.exact",
      "args": [
        "$p.tenantPeriodicDaysTable",
        "$in.state"
      ],
      "requires": [
        "$n.guardState"
      ]
    },
    {
      "id": "tenantFixedDays",
      "op": "lookup.exact",
      "args": [
        "$p.tenantFixedDaysTable",
        "$in.state"
      ],
      "requires": [
        "$n.guardState"
      ]
    },
    {
      "id": "tenantNoticeDaysRaw",
      "op": "logic.if",
      "args": [
        "$n.isFixedBool",
        "$n.tenantFixedDays",
        "$n.tenantPeriodicDays"
      ]
    },
    {
      "id": "tenantNoticeDays",
      "op": "math.add",
      "args": [
        "$n.tenantNoticeDaysRaw",
        "$p.zero"
      ]
    },
    {
      "id": "landlordPeriodicDays",
      "op": "lookup.exact",
      "args": [
        "$p.landlordPeriodicDaysTable",
        "$in.state"
      ],
      "requires": [
        "$n.guardState"
      ]
    },
    {
      "id": "landlordFixedDays",
      "op": "lookup.exact",
      "args": [
        "$p.landlordFixedDaysTable",
        "$in.state"
      ],
      "requires": [
        "$n.guardState"
      ]
    },
    {
      "id": "landlordNoticeDaysRaw",
      "op": "logic.if",
      "args": [
        "$n.isFixedBool",
        "$n.landlordFixedDays",
        "$n.landlordPeriodicDays"
      ]
    },
    {
      "id": "landlordNoticeDays",
      "op": "math.add",
      "args": [
        "$n.landlordNoticeDaysRaw",
        "$p.zero"
      ]
    },
    {
      "id": "rentNoticeDaysRaw",
      "op": "lookup.exact",
      "args": [
        "$p.rentNoticeDaysTable",
        "$in.state"
      ],
      "requires": [
        "$n.guardState"
      ]
    },
    {
      "id": "rentNoticeDays",
      "op": "math.add",
      "args": [
        "$n.rentNoticeDaysRaw",
        "$p.zero"
      ]
    },
    {
      "id": "rentFreqMonthsRaw",
      "op": "lookup.exact",
      "args": [
        "$p.rentFreqMonthsTable",
        "$in.state"
      ],
      "requires": [
        "$n.guardState"
      ]
    },
    {
      "id": "rentFreqMonths",
      "op": "math.add",
      "args": [
        "$n.rentFreqMonthsRaw",
        "$p.zero"
      ]
    },
    {
      "id": "noGroundsRaw",
      "op": "lookup.exact",
      "args": [
        "$p.noGroundsAllowedTable",
        "$in.state"
      ],
      "requires": [
        "$n.guardState"
      ]
    },
    {
      "id": "noGroundsAllowed",
      "op": "logic.eq",
      "args": [
        "$n.noGroundsRaw",
        "$p.one"
      ]
    }
  ],
  "outputs": [
    {
      "id": "baseBondAud",
      "ref": "$n.baseBondAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "petBondAud",
      "ref": "$n.petBondAud",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalMaxBondAud",
      "ref": "$n.totalMaxBondAud",
      "type": "money",
      "primary": true
    },
    {
      "id": "isUncapped",
      "ref": "$n.isUncapped",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "isHighRentTier",
      "ref": "$n.isHighRentTier",
      "type": "boolean",
      "primary": false
    },
    {
      "id": "bondTierCode",
      "ref": "$n.bondTierCode",
      "type": "integer",
      "primary": false
    },
    {
      "id": "tenantNoticeDays",
      "ref": "$n.tenantNoticeDays",
      "type": "integer",
      "primary": false
    },
    {
      "id": "landlordNoticeDays",
      "ref": "$n.landlordNoticeDays",
      "type": "integer",
      "primary": false
    },
    {
      "id": "rentNoticeDays",
      "ref": "$n.rentNoticeDays",
      "type": "integer",
      "primary": false
    },
    {
      "id": "rentFreqMonths",
      "ref": "$n.rentFreqMonths",
      "type": "integer",
      "primary": false
    },
    {
      "id": "noGroundsAllowed",
      "ref": "$n.noGroundsAllowed",
      "type": "boolean",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
