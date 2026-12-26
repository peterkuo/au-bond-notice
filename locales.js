'use strict';

// (A)-class Australia-specific app: UI supports English (en) only.
// Unsupported primary browser languages fall back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "AU Rental Bond & Notice",
    "regionBadge": "AU Only",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & State Rules",
    "close": "Close",
    "share": "Share",
    "shareCopied": "Summary link copied.",
    "shareFailed": "Unable to share or copy the link.",
    "heroLabel": "Maximum legal rental bond",
    "bondUncapped": "Uncapped",
    "tierStandard": "4-week cap",
    "tierMonth": "1-month cap",
    "tierHighRent6w": "6-week high-rent cap",
    "tierUncapped": "Uncapped (high rent)",
    "formulaWeeks": "${rent}/wk × 4 weeks ({board})",
    "formulaMonth": "${rent}/wk × 52 ÷ 12 ({board})",
    "formulaSixWeeks": "${rent}/wk × 6 weeks (>${thresh}/wk · {board})",
    "formulaUncapped": "Rent > ${thresh}/wk: no statutory cap (negotiable · {board})",
    "petBondIncluded": "+ ${pet} pet bond included",
    "petBondProhibited": "Pet bond: $0 (prohibited in {state})",
    "rentCapLabel": "Rent increase limit",
    "rentFreq12": "Once every 12 months",
    "rentFreq6": "Once every 6 months (NT)",
    "stateLabel": "State / Territory (Australia)",
    "rentLabel": "Weekly rent (AUD)",
    "leaseLabel": "Lease type",
    "leasePeriodic": "Periodic (rolling)",
    "leaseFixed": "End of fixed term",
    "petLabel": "Pets on lease",
    "petNo": "No pets",
    "petYes": "With pet(s)",
    "dateLabel": "Notice / Last increase date",
    "todayBtn": "Today",
    "chartTitle": "Required Notice Windows ({state})",
    "legendTenant": "Tenant",
    "legendRent": "Rent hike",
    "legendLandlord": "Landlord",
    "barTenant": "Tenant vacate",
    "barRent": "Rent increase",
    "barLandlord": "Landlord vacate",
    "daysShort": "{d}d",
    "cardTenantVacate": "Tenant notice to vacate",
    "cardLandlordVacate": "Landlord notice to vacate",
    "cardRentNotice": "Rent increase notice",
    "cardRentFreq": "Next 12m / 6m eligible date",
    "earliestDate": "Earliest: {date}",
    "noGroundsBanned": "Prescribed statutory ground required",
    "noGroundsAllowed": "No-grounds termination permitted",
    "rentFormTag": "Mandatory prescribed form required",
    "rentCpiTag": "Capped at 110% Canberra Rent CPI growth",
    "copySummary": "Copy summary",
    "reset": "Reset",
    "copied": "Summary copied to clipboard.",
    "copyFallback": "Copy failed. Please select and copy from screen.",
    "resetDone": "Inputs reset to defaults.",
    "undo": "Undo",
    "disclaimerShort": "Local estimate only (Australia 2025–2026 tenancy rules). Not formal legal, tax, or financial advice.",
    "sourcesHeading": "Applicable Region & Official Sources (AU)",
    "sourcesBody": "Built exclusively for Australian residential tenancies (NSW, VIC, QLD, WA, SA, TAS, ACT, NT) using 2025–2026 statutory caps and notice baselines: NSW Fair Trading, Consumer Affairs Victoria, RTA Queensland, Consumer Protection WA, CBS South Australia, CBOS Tasmania, Access Canberra, and NT Consumer Affairs. Local estimate only — not formal legal advice. Always check your state authority or current lease before serving notices.",
    "notesHeading": "Key State Exceptions (2025–2026)",
    "notesBody": "High-rent bond exceptions apply only in SA (> $800/wk → 6 weeks), VIC (> $900/wk → uncapped), and WA (> $1,200/wk → uncapped). Only WA permits a separate pet bond (up to $350). QLD rent increases are capped at once every 12 months per property (not reset by renewal). NT allows rent increases every 6 months with 30 days notice.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "moreApps": "More apps by TaiOne ↗",
    "moreAppsAria": "More apps by TaiOne (opens in a new tab)",
    "feedback": "Report issue / suggestion / wish",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "summaryTemplate": "AU Rental Bond & Notice ({state} · {lease})\nWeekly rent: ${rent}/wk · Max bond: {bond}\nTenant vacate: {tenantNotice} (earliest {tenantDate})\nLandlord vacate: {landlordNotice} (earliest {landlordDate})\nRent increase: {rentNotice}, max 1/{freq}m (effective {rentDate}; next {freq}m cycle {freqDate})"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}

if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
