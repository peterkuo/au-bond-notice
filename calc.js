'use strict';

// Pure deterministic Australian residential tenancy rules engine (2025-2026 baseline).
// Covers all 8 jurisdictions: NSW, VIC, QLD, WA, SA, TAS, ACT, NT.

const STATE_ORDER = Object.freeze(['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT']);

const STATES = Object.freeze({
  NSW: Object.freeze({
    code: 'NSW',
    name: 'New South Wales',
    regulator: 'NSW Fair Trading',
    bondBoard: 'Rental Bonds Online',
    formulaType: 'weeks',
    bondWeeks: 4,
    highRentThreshold: null,
    highRentCap: 'none',
    petBondMax: 0,
    petBondNote: 'Separate pet bonds prohibited',
    rentFreqMonths: 12,
    rentNoticeDays: 60,
    rentNoticeLabel: '60 days',
    rentFormRequired: false,
    rentCpiCap: false,
    rentRuleNote: 'Max once every 12 months across fixed & periodic leases; 60 days written notice.',
    tenantPeriodicDays: 21,
    tenantFixedDays: 14,
    tenantPeriodicLabel: '21 days',
    tenantFixedLabel: '14 days (by end date)',
    landlordPeriodicDays: 90,
    landlordFixedDays: 90,
    landlordFixedShortDays: 60,
    landlordPeriodicLabel: '90 days (prescribed ground)',
    landlordFixedLabel: '60d (<=6m) / 90d (>6m) + ground',
    noGroundsPeriodic: false,
    noGroundsFixed: false
  }),
  VIC: Object.freeze({
    code: 'VIC',
    name: 'Victoria',
    regulator: 'Consumer Affairs Victoria',
    bondBoard: 'RTBA',
    formulaType: 'month52_12',
    bondWeeks: 4,
    highRentThreshold: 900,
    highRentCap: 'uncapped',
    petBondMax: 0,
    petBondNote: 'Separate pet bonds prohibited',
    rentFreqMonths: 12,
    rentNoticeDays: 90,
    rentNoticeLabel: '90 days',
    rentFormRequired: true,
    rentCpiCap: false,
    rentRuleNote: 'Max once every 12 months; 90 days written notice on mandatory CAV form.',
    tenantPeriodicDays: 28,
    tenantFixedDays: 28,
    tenantPeriodicLabel: '28 days',
    tenantFixedLabel: '28 days (by end date)',
    landlordPeriodicDays: 90,
    landlordFixedDays: 90,
    landlordPeriodicLabel: '90 days (prescribed ground)',
    landlordFixedLabel: '90 days (prescribed ground)',
    noGroundsPeriodic: false,
    noGroundsFixed: false
  }),
  QLD: Object.freeze({
    code: 'QLD',
    name: 'Queensland',
    regulator: 'RTA Queensland',
    bondBoard: 'RTA Web Services',
    formulaType: 'weeks',
    bondWeeks: 4,
    highRentThreshold: null,
    highRentCap: 'none',
    petBondMax: 0,
    petBondNote: 'Separate pet bonds prohibited',
    rentFreqMonths: 12,
    rentNoticeDays: 60,
    rentNoticeLabel: '2 months (60 days)',
    rentFormRequired: false,
    rentCpiCap: false,
    rentRuleNote: 'Max once every 12 months per property (not reset on renewal); 2 months written notice.',
    tenantPeriodicDays: 14,
    tenantFixedDays: 14,
    tenantPeriodicLabel: '14 days',
    tenantFixedLabel: '14 days (by end date)',
    landlordPeriodicDays: 60,
    landlordFixedDays: 60,
    landlordPeriodicLabel: '2 months (60 days + ground)',
    landlordFixedLabel: '2 months (60 days + ground)',
    noGroundsPeriodic: false,
    noGroundsFixed: false
  }),
  WA: Object.freeze({
    code: 'WA',
    name: 'Western Australia',
    regulator: 'Consumer Protection WA',
    bondBoard: 'BondsOnline',
    formulaType: 'weeks',
    bondWeeks: 4,
    highRentThreshold: 1200,
    highRentCap: 'uncapped',
    petBondMax: 350,
    petBondNote: 'Up to $350 pet bond allowed (Mar 2026 rule)',
    rentFreqMonths: 12,
    rentNoticeDays: 60,
    rentNoticeLabel: '60 days',
    rentFormRequired: true,
    rentCpiCap: false,
    rentRuleNote: 'Max once every 12 months across renewals; 60 days notice on mandatory Form 10.',
    tenantPeriodicDays: 21,
    tenantFixedDays: 30,
    tenantPeriodicLabel: '21 days',
    tenantFixedLabel: '30 days before expiry',
    landlordPeriodicDays: 60,
    landlordFixedDays: 30,
    landlordPeriodicLabel: '60 days (no-grounds allowed)',
    landlordFixedLabel: '30 days before expiry (Form 1C)',
    noGroundsPeriodic: true,
    noGroundsFixed: true
  }),
  SA: Object.freeze({
    code: 'SA',
    name: 'South Australia',
    regulator: 'CBS South Australia',
    bondBoard: 'Residential Bonds Online',
    formulaType: 'weeks',
    bondWeeks: 4,
    highRentThreshold: 800,
    highRentCap: '6weeks',
    highRentWeeks: 6,
    petBondMax: 0,
    petBondNote: 'Separate pet bonds prohibited',
    rentFreqMonths: 12,
    rentNoticeDays: 60,
    rentNoticeLabel: '60 days',
    rentFormRequired: false,
    rentCpiCap: false,
    rentRuleNote: 'Max once every 12 months; 60 days written notice.',
    tenantPeriodicDays: 28,
    tenantFixedDays: 28,
    tenantPeriodicLabel: '28 days (7d if served notice)',
    tenantFixedLabel: '28 days before expiry',
    landlordPeriodicDays: 60,
    landlordFixedDays: 60,
    landlordPeriodicLabel: '60-90 days (prescribed ground)',
    landlordFixedLabel: '60 days (prescribed ground)',
    noGroundsPeriodic: false,
    noGroundsFixed: false
  }),
  TAS: Object.freeze({
    code: 'TAS',
    name: 'Tasmania',
    regulator: 'CBOS Tasmania',
    bondBoard: 'MyBond',
    formulaType: 'weeks',
    bondWeeks: 4,
    highRentThreshold: null,
    highRentCap: 'none',
    petBondMax: 0,
    petBondNote: 'Separate pet bonds prohibited',
    rentFreqMonths: 12,
    rentNoticeDays: 60,
    rentNoticeLabel: '60 days',
    rentFormRequired: false,
    rentCpiCap: false,
    rentRuleNote: 'Max once every 12 months; 60 days written notice.',
    tenantPeriodicDays: 14,
    tenantFixedDays: 14,
    tenantPeriodicLabel: '14 days',
    tenantFixedLabel: '14 days / check lease expiry',
    landlordPeriodicDays: 42,
    landlordFixedDays: 42,
    landlordPeriodicLabel: '42 clear days (ground + proof)',
    landlordFixedLabel: '42 clear days (ground + proof)',
    noGroundsPeriodic: false,
    noGroundsFixed: false
  }),
  ACT: Object.freeze({
    code: 'ACT',
    name: 'Australian Capital Territory',
    regulator: 'Access Canberra',
    bondBoard: 'ACT Revenue Office',
    formulaType: 'weeks',
    bondWeeks: 4,
    highRentThreshold: null,
    highRentCap: 'none',
    petBondMax: 0,
    petBondNote: 'Separate pet bonds prohibited',
    rentFreqMonths: 12,
    rentNoticeDays: 56,
    rentNoticeLabel: '8 weeks (56 days)',
    rentFormRequired: false,
    rentCpiCap: true,
    rentRuleNote: 'Max once every 12 months; 8 wks notice; capped at 110% Canberra Rent CPI growth unless agreed/ACAT.',
    tenantPeriodicDays: 21,
    tenantFixedDays: 21,
    tenantPeriodicLabel: '3 weeks (21 days)',
    tenantFixedLabel: '3 weeks (21 days)',
    landlordPeriodicDays: 56,
    landlordFixedDays: 56,
    landlordPeriodicLabel: '8-26 weeks (prescribed ground)',
    landlordFixedLabel: '8-26 weeks (prescribed ground)',
    noGroundsPeriodic: false,
    noGroundsFixed: false
  }),
  NT: Object.freeze({
    code: 'NT',
    name: 'Northern Territory',
    regulator: 'NT Consumer Affairs',
    bondBoard: 'NT Bond Scheme',
    formulaType: 'weeks',
    bondWeeks: 4,
    highRentThreshold: null,
    highRentCap: 'none',
    petBondMax: 0,
    petBondNote: 'Separate pet bonds prohibited',
    rentFreqMonths: 6,
    rentNoticeDays: 30,
    rentNoticeLabel: '30 days',
    rentFormRequired: false,
    rentCpiCap: false,
    rentRuleNote: 'Outlier: allowed once every 6 months with 30 days written notice.',
    tenantPeriodicDays: 14,
    tenantFixedDays: 14,
    tenantPeriodicLabel: '14 days',
    tenantFixedLabel: '14 days (by end date)',
    landlordPeriodicDays: 60,
    landlordFixedDays: 60,
    landlordPeriodicLabel: '60 days (no-fault allowed)',
    landlordFixedLabel: '60 days before expiry',
    noGroundsPeriodic: true,
    noGroundsFixed: true
  })
});

function todayIsoDate() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseIsoDate(iso) {
  if (typeof iso !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const utc = new Date(Date.UTC(y, mo - 1, d));
  if (utc.getUTCFullYear() !== y || utc.getUTCMonth() !== mo - 1 || utc.getUTCDate() !== d) {
    return null;
  }
  return utc;
}

function toIsoDate(utcDate) {
  const y = utcDate.getUTCFullYear();
  const m = String(utcDate.getUTCMonth() + 1).padStart(2, '0');
  const d = String(utcDate.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function addDays(isoDate, days) {
  const base = parseIsoDate(isoDate) || parseIsoDate(todayIsoDate());
  const next = new Date(base.getTime() + Math.trunc(days) * 86400000);
  return toIsoDate(next);
}

function addMonths(isoDate, months) {
  const base = parseIsoDate(isoDate) || parseIsoDate(todayIsoDate());
  const y = base.getUTCFullYear();
  const m = base.getUTCMonth();
  const d = base.getUTCDate();
  const targetMonthIndex = m + Math.trunc(months);
  const firstOfTarget = new Date(Date.UTC(y, targetMonthIndex, 1));
  const lastDayOfTarget = new Date(Date.UTC(firstOfTarget.getUTCFullYear(), firstOfTarget.getUTCMonth() + 1, 0)).getUTCDate();
  const clampedDay = Math.min(d, lastDayOfTarget);
  return toIsoDate(new Date(Date.UTC(firstOfTarget.getUTCFullYear(), firstOfTarget.getUTCMonth(), clampedDay)));
}

const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatAusDate(isoDate) {
  const utc = parseIsoDate(isoDate);
  if (!utc) return isoDate;
  const dow = SHORT_DAYS[utc.getUTCDay()];
  const day = utc.getUTCDate();
  const mon = SHORT_MONTHS[utc.getUTCMonth()];
  const year = utc.getUTCFullYear();
  return `${dow}, ${day} ${mon} ${year}`;
}

function normalizeConfig(raw = {}) {
  const stateCode = Object.hasOwn(STATES, raw.stateCode) ? raw.stateCode : 'NSW';
  const rentNum = Number(raw.weeklyRent);
  const weeklyRent = Number.isFinite(rentNum) ? Math.min(10000, Math.max(100, Math.round(rentNum))) : 650;
  const leaseType = raw.leaseType === 'fixed' ? 'fixed' : 'periodic';
  const hasPet = Boolean(raw.hasPet);
  const parsedDate = parseIsoDate(raw.refDate);
  const refDate = parsedDate ? toIsoDate(parsedDate) : todayIsoDate();
  return { stateCode, weeklyRent, leaseType, hasPet, refDate };
}

function computeBondAndNotice(rawConfig = {}) {
  const config = normalizeConfig(rawConfig);
  const rule = STATES[config.stateCode];
  const rent = config.weeklyRent;

  let baseBond = null;
  let bondTier = 'standard';
  let bondFormulaKey = 'formulaWeeks';

  if (rule.highRentThreshold !== null && rent > rule.highRentThreshold) {
    if (rule.highRentCap === 'uncapped') {
      baseBond = null;
      bondTier = 'uncapped';
      bondFormulaKey = 'formulaUncapped';
    } else if (rule.highRentCap === '6weeks') {
      baseBond = rent * rule.highRentWeeks;
      bondTier = 'high-rent-6w';
      bondFormulaKey = 'formulaSixWeeks';
    }
  } else if (rule.formulaType === 'month52_12') {
    baseBond = Math.round((rent * 52) / 12);
    bondTier = 'month';
    bondFormulaKey = 'formulaMonth';
  } else {
    baseBond = rent * rule.bondWeeks;
    bondTier = 'standard';
    bondFormulaKey = 'formulaWeeks';
  }

  const petBond = config.hasPet ? rule.petBondMax : 0;
  const totalMaxBond = baseBond === null ? null : baseBond + petBond;

  const isFixed = config.leaseType === 'fixed';
  const tenantNoticeDays = isFixed ? rule.tenantFixedDays : rule.tenantPeriodicDays;
  const tenantNoticeLabel = isFixed ? rule.tenantFixedLabel : rule.tenantPeriodicLabel;
  const landlordNoticeDays = isFixed ? rule.landlordFixedDays : rule.landlordPeriodicDays;
  const landlordNoticeLabel = isFixed ? rule.landlordFixedLabel : rule.landlordPeriodicLabel;
  const noGroundsAllowed = isFixed ? rule.noGroundsFixed : rule.noGroundsPeriodic;

  const tenantVacateDate = addDays(config.refDate, tenantNoticeDays);
  const landlordVacateDate = addDays(config.refDate, landlordNoticeDays);
  const rentNoticeEffectiveDate = addDays(config.refDate, rule.rentNoticeDays);
  const nextFrequencyDate = addMonths(config.refDate, rule.rentFreqMonths);

  return {
    config,
    rule,
    baseBond,
    petBond,
    totalMaxBond,
    isUncapped: baseBond === null,
    bondTier,
    bondFormulaKey,
    tenantNoticeDays,
    tenantNoticeLabel,
    landlordNoticeDays,
    landlordNoticeLabel,
    noGroundsAllowed,
    tenantVacateDate,
    landlordVacateDate,
    rentNoticeEffectiveDate,
    nextFrequencyDate
  };
}

if (typeof module !== 'undefined') {
  module.exports = {
    STATE_ORDER,
    STATES,
    todayIsoDate,
    parseIsoDate,
    addDays,
    addMonths,
    formatAusDate,
    normalizeConfig,
    computeBondAndNotice
  };
}
