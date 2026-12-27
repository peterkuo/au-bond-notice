'use strict';

const el = id => document.getElementById(id);
const storageKey = 'au-bond-notice.language';
const stateKey = 'au-bond-notice.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

function defaultState() {
  return {
    schemaVersion: 1,
    stateCode: 'NSW',
    weeklyRent: 650,
    leaseType: 'periodic',
    hasPet: false,
    refDate: todayIsoDate()
  };
}

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(defaultState());
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(defaultState());
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(defaultState());
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatAud(amount) {
  return '$' + Math.round(amount).toLocaleString('en-AU');
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'au-bond-notice', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderNoticeSvg(result, t) {
  const svg = el('noticeSvg');
  if (!svg) return;
  const W = 640;
  const H = 164;
  const pad = { top: 20, right: 64, bottom: 26, left: 136 };
  const plotW = W - pad.left - pad.right;
  const maxDays = 100;

  const xOf = d => pad.left + (Math.min(maxDays, Math.max(0, d)) / maxDays) * plotW;
  const nodes = [];

  // Vertical day ticks: 0, 14, 30, 60, 90
  for (const d of [0, 14, 30, 60, 90]) {
    const x = xOf(d);
    nodes.push(svgEl('line', {
      x1: x, y1: pad.top - 4, x2: x, y2: H - pad.bottom,
      stroke: '#e2e0d5', 'stroke-width': 1, 'stroke-dasharray': d === 0 ? 'none' : '3 3'
    }));
    nodes.push(svgEl('text', {
      x, y: H - 8, 'text-anchor': 'middle', fill: '#5b665e', 'font-size': 11
    }, t.daysShort.replace('{d}', String(d))));
  }

  const rows = [
    { label: t.barTenant, days: result.tenantNoticeDays, color: '#2f5746', y: 36 },
    { label: t.barRent, days: result.rule.rentNoticeDays, color: '#b87b24', y: 76 },
    { label: t.barLandlord, days: result.landlordNoticeDays, color: '#4a5d52', y: 116 }
  ];

  for (const row of rows) {
    nodes.push(svgEl('text', {
      x: pad.left - 12, y: row.y + 5,
      'text-anchor': 'end', fill: '#252f28', 'font-size': 12.5, 'font-weight': 600
    }, row.label));
    nodes.push(svgEl('rect', {
      x: pad.left, y: row.y - 10, width: plotW, height: 20, rx: 6,
      fill: '#ebe8dd'
    }));
    const w = Math.max(10, xOf(row.days) - pad.left);
    nodes.push(svgEl('rect', {
      x: pad.left, y: row.y - 10, width: w, height: 20, rx: 6,
      fill: row.color
    }));
    nodes.push(svgEl('text', {
      x: pad.left + w + 8, y: row.y + 4.5,
      'text-anchor': 'start', fill: '#252f28', 'font-size': 12, 'font-weight': 700
    }, row.days + 'd'));
  }

  svg.replaceChildren(...nodes);
}

function render() {
  const t = messages[currentLang()];
  const result = computeBondAndNotice(state);
  state = result.config;
  const { rule } = result;

  // Hero bond value & tier pill
  const tierMap = {
    standard: t.tierStandard,
    month: t.tierMonth,
    'high-rent-6w': t.tierHighRent6w,
    uncapped: t.tierUncapped
  };
  const pill = el('bondTierPill');
  pill.dataset.tier = result.bondTier;
  pill.textContent = tierMap[result.bondTier];

  el('bondValue').textContent = result.isUncapped ? t.bondUncapped : formatAud(result.totalMaxBond);

  const formulaTemplate = t[result.bondFormulaKey];
  el('bondFormula').textContent = formulaTemplate
    .replace('{rent}', '$' + state.weeklyRent.toLocaleString('en-AU'))
    .replace('{thresh}', rule.highRentThreshold ? '$' + rule.highRentThreshold.toLocaleString('en-AU') : '')
    .replace('{board}', rule.bondBoard);

  if (result.petBond > 0) {
    el('petBondNote').textContent = t.petBondIncluded.replace('{pet}', '$' + result.petBond.toLocaleString('en-AU'));
  } else if (state.hasPet && rule.petBondMax === 0) {
    el('petBondNote').textContent = t.petBondProhibited.replace('{state}', rule.code);
  } else {
    el('petBondNote').textContent = rule.petBondNote;
  }

  const freqLabel = rule.rentFreqMonths === 6 ? t.rentFreq6 : t.rentFreq12;
  el('rentRuleSummary').textContent = `${freqLabel} · ${rule.rentNoticeLabel}`;

  // Active button states
  for (const btn of document.querySelectorAll('[data-state]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.state === state.stateCode));
  }
  for (const btn of document.querySelectorAll('[data-lease]')) {
    btn.setAttribute('aria-pressed', String(btn.dataset.lease === state.leaseType));
  }
  for (const btn of document.querySelectorAll('[data-pet]')) {
    btn.setAttribute('aria-pressed', String((btn.dataset.pet === 'yes') === state.hasPet));
  }

  // Inputs sync
  const rentInput = el('weeklyRent');
  if (document.activeElement !== rentInput) rentInput.value = String(state.weeklyRent);
  el('rentRange').value = String(Math.min(2000, Math.max(200, state.weeklyRent)));
  const dateInput = el('refDate');
  if (document.activeElement !== dateInput) dateInput.value = state.refDate;

  // Chart & breakdown
  el('chartTitle').textContent = t.chartTitle.replace('{state}', rule.code);
  renderNoticeSvg(result, t);

  el('bdTenantNotice').textContent = result.tenantNoticeLabel;
  el('bdTenantDate').textContent = t.earliestDate.replace('{date}', formatAusDate(result.tenantVacateDate));

  el('bdLandlordNotice').textContent = result.landlordNoticeLabel;
  el('bdLandlordDate').textContent = t.earliestDate.replace('{date}', formatAusDate(result.landlordVacateDate));
  const groundsEl = el('bdGroundsNote');
  groundsEl.textContent = result.noGroundsAllowed ? t.noGroundsAllowed : t.noGroundsBanned;
  groundsEl.classList.toggle('is-safe', !result.noGroundsAllowed);

  el('bdRentNotice').textContent = rule.rentNoticeLabel;
  el('bdRentDate').textContent = t.earliestDate.replace('{date}', formatAusDate(result.rentNoticeEffectiveDate));
  const extraEl = el('bdRentExtra');
  if (rule.rentCpiCap) {
    extraEl.textContent = t.rentCpiTag;
    extraEl.classList.add('is-safe');
  } else if (rule.rentFormRequired) {
    extraEl.textContent = t.rentFormTag;
    extraEl.classList.remove('is-safe');
  } else {
    extraEl.textContent = '';
  }

  el('bdRentFreq').textContent = freqLabel;
  el('bdFreqDate').textContent = t.earliestDate.replace('{date}', formatAusDate(result.nextFrequencyDate));
}

// Event wiring
for (const btn of document.querySelectorAll('[data-state]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, stateCode: btn.dataset.state });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-lease]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, leaseType: btn.dataset.lease });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-pet]')) {
  btn.onclick = () => {
    state = normalizeConfig({ ...state, hasPet: btn.dataset.pet === 'yes' });
    saveState();
    render();
  };
}

function updateRent(next) {
  state = normalizeConfig({ ...state, weeklyRent: next });
  saveState();
  render();
}

el('rentDown').onclick = () => updateRent(state.weeklyRent - 50);
el('rentUp').onclick = () => updateRent(state.weeklyRent + 50);
el('weeklyRent').oninput = () => {
  const v = Number(el('weeklyRent').value);
  if (Number.isFinite(v) && v >= 100) updateRent(v);
};
el('weeklyRent').onblur = () => { el('weeklyRent').value = String(state.weeklyRent); };
el('rentRange').oninput = () => updateRent(Number(el('rentRange').value));

el('refDate').onchange = () => {
  state = normalizeConfig({ ...state, refDate: el('refDate').value });
  saveState();
  render();
};
el('todayBtn').onclick = () => {
  state = normalizeConfig({ ...state, refDate: todayIsoDate() });
  saveState();
  render();
};

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  const res = computeBondAndNotice(state);
  const bondStr = res.isUncapped ? t.bondUncapped : formatAud(res.totalMaxBond);
  const leaseStr = state.leaseType === 'fixed' ? t.leaseFixed : t.leasePeriodic;
  const text = t.summaryTemplate
    .replace('{state}', res.rule.code)
    .replace('{lease}', leaseStr)
    .replace('{rent}', '$' + state.weeklyRent.toLocaleString('en-AU'))
    .replace('{bond}', bondStr)
    .replace('{tenantNotice}', res.tenantNoticeLabel)
    .replace('{tenantDate}', formatAusDate(res.tenantVacateDate))
    .replace('{landlordNotice}', res.landlordNoticeLabel)
    .replace('{landlordDate}', formatAusDate(res.landlordVacateDate))
    .replace('{rentNotice}', res.rule.rentNoticeLabel)
    .replaceAll('{freq}', String(res.rule.rentFreqMonths))
    .replace('{rentDate}', formatAusDate(res.rentNoticeEffectiveDate))
    .replace('{freqDate}', formatAusDate(res.nextFrequencyDate));
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
    } else {
      showToast(t.copyFallback);
    }
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(defaultState());
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();
