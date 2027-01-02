'use strict';

const messages = {
  en: {
    name: 'English',
    title: 'AU Rental Bond & Notice (2026)',
    skipToMain: 'Skip to calculator',
    appName: 'AU Rental Bond & Notice 2026',
    appSub: 'NSW/QLD 4w · VIC 1m (≤A$900) · SA 6w (>A$800) · WA +A$350 Pet',
    langLabel: 'Language',
    offlineSave: 'Offline version',
    offlineTitle: 'Download standalone offline HTML file',
    about: 'About',
    close: 'Close',
    lawBadge: 'Australia 2026 Residential Tenancies Acts · NSW/QLD 4-Week Cap · VIC 1-Month Exact Cents (≤A$900/wk) · Statutory Notice Windows',
    msBond: 'Max Bond',
    msLandlord: 'Landlord',
    msRentNotice: 'Rent Notice',
    inputsHeading: 'State, Weekly Rent & Lease Details (2026)',
    resetBtn: 'Reset',
    presetNsw: 'NSW A$600',
    presetVic: 'VIC A$650 Fixed',
    presetQld: 'QLD A$950',
    presetWa: 'WA A$650 + Pet',
    lblState: 'State / Territory',
    stNSW: 'NSW — New South Wales',
    stVIC: 'VIC — Victoria',
    stQLD: 'QLD — Queensland',
    stWA: 'WA — Western Australia',
    stSA: 'SA — South Australia',
    stTAS: 'TAS — Tasmania',
    stACT: 'ACT — Capital Territory',
    stNT: 'NT — Northern Territory',
    hintState: 'High-rent exceptions: VIC >A$900/wk (uncapped), SA >A$800/wk (6 weeks), WA >A$1,200/wk (uncapped).',
    lblRent: 'Weekly Rent (AUD)',
    hintRent: 'Positive weekly rent (0.01–100000.00 AUD, ungrouped, up to 2 decimal places).',
    lblLease: 'Lease Type',
    leasePeriodic: 'Periodic (rolling)',
    leaseFixed: 'End of fixed term',
    hintLease: 'Affects landlord & tenant vacate notice (e.g. NSW fixed 30d vs periodic 90d; VIC fixed 60d vs 90d).',
    lblPet: 'Pets on Lease',
    petNo: 'No pets',
    petYes: 'With pet(s)',
    hintPet: 'Only WA allows a separate pet bond (up to A$350 when rent ≤A$1,200/wk). Prohibited in all other states.',
    saveToggle: 'Save in this browser',
    clearSaved: 'Clear saved data',
    confirmClear: 'Confirm clear?',
    cancelBtn: 'Cancel',
    resultsHeading: 'Maximum Bond & Notice Periods',
    copyBtn: 'Copy',
    csvBtn: 'Export CSV',
    shareBtn: 'Share',
    printBtn: 'Print A4',
    kpiBond: 'Max Legal Bond',
    kpiLandlord: 'Landlord Notice',
    kpiTenant: 'Tenant Notice',
    kpiRentRule: 'Rent Increase',
    breakdownHeading: 'Itemized 2026 Statutory Breakdown',
    rowState: 'Jurisdiction & Regulator',
    rowBaseBond: 'Base Bond Cap',
    rowPetBond: 'Separate Pet Bond',
    rowTotalBond: 'Total Maximum Legal Bond',
    rowBondBasis: 'Statutory Cap Rule',
    rowTenantNotice: 'Tenant Notice to Vacate',
    rowLandlordNotice: 'Landlord Notice to Vacate',
    rowNoGrounds: 'No-Grounds Termination',
    rowRentNotice: 'Rent Increase Written Notice',
    rowRentFreq: 'Rent Increase Frequency Limit',
    bondUncapped: 'Uncapped',
    tier4w: '4 weeks of weekly rent',
    tier1m: '1 month rent (weekly × 52 ÷ 12, exact cents)',
    tier6w: '6 weeks of weekly rent (>A$800/wk SA)',
    tierUncapped: 'No statutory cap (high-rent exception)',
    petIncluded: '+A$350.00 WA pet bond included',
    petProhibited: 'A$0.00 (separate pet bond prohibited)',
    petNone: 'A$0.00 (no pets)',
    noGroundsBanned: 'Banned (prescribed statutory ground required)',
    noGroundsAllowed: 'Permitted under state law',
    daysUnit: 'days',
    monthsFreq: 'Once every {m} months',
    stCappedOk: 'Statutory bond cap active under 2026 state Residential Tenancies Act.',
    stUncappedWarn: 'High-rent exception: no statutory maximum bond cap applies in this state.',
    stWaPetSuffix: ' Includes up to A$350.00 WA pet bond.',
    errInvalidInput: 'Please fix the highlighted input before calculating.',
    copied: 'Summary copied to clipboard.',
    shared: 'Clean app link copied to clipboard.',
    copyFailed: 'Clipboard unavailable — copy from the box below.',
    csvDone: 'CSV exported.',
    manualCopyLabel: 'Clipboard blocked — select and copy the text below:',
    undoNotice: 'Inputs updated.',
    undoBtn: 'Undo',
    conflictNotice: 'Saved data was changed in another tab.',
    reloadLatest: 'Load latest',
    overwriteSaved: 'Keep mine',
    corruptNotice: 'Saved browser data could not be read. Defaults are active.',
    recoverDefaults: 'Recover',
    clearCorruptOnly: 'Clear saved data only',
    resetInputsToo: 'Clear & reset inputs',
    clearFailedNotice: 'Could not clear browser storage. Try again.',
    retryClear: 'Retry clear',
    sourcesHeading: 'Legal Basis (2026) & Scope Limits',
    caveatText: 'Local offline estimate based on 2026 Australian state and territory Residential Tenancies Acts (NSW, VIC, QLD, WA, SA, TAS, ACT, NT). Excludes commercial, boarding house, and special breach/arrears notices. Not formal legal advice.',
    aboutBody: 'AU Rental Bond & Notice runs 100% locally in your browser with zero network tracking. Uses exact integer-cent arithmetic (HALF_UP) for all 2026 Australian bond caps and notice periods.',
    browserUpdates: 'Automatic online updates',
    checkUpdate: 'Check for updates',
    checking: 'Checking…',
    latest: 'Already up to date.',
    updated: 'Update saved. Reload to apply.',
    updateFailed: 'Update check failed. Try again when online.'
  },
  'zh-TW': {
    name: '繁體中文',
    title: '澳洲租屋押金與退租期 (2026)',
    skipToMain: '跳至試算表',
    appName: '澳洲租屋押金與退租期 2026',
    appSub: 'NSW/QLD 4週 · VIC 1個月(≤A$900) · SA 6週(>A$800) · WA 寵物押金',
    langLabel: '語言',
    offlineSave: '離線版本',
    offlineTitle: '下載單檔離線 HTML',
    about: '關於',
    close: '關閉',
    lawBadge: '澳洲 2026 各州住宅租賃法 · NSW/QLD 4 週上限 · VIC 精確分位 1 個月（≤A$900/週）· 法定通知期',
    msBond: '押金上限',
    msLandlord: '房東通知',
    msRentNotice: '漲租通知',
    inputsHeading: '州別、週租金與租約類型 (2026)',
    resetBtn: '重設',
    presetNsw: 'NSW A$600',
    presetVic: 'VIC A$650 定期',
    presetQld: 'QLD A$950',
    presetWa: 'WA A$650 含寵物',
    lblState: '州／領地',
    stNSW: 'NSW — 新南威爾斯',
    stVIC: 'VIC — 維多利亞',
    stQLD: 'QLD — 昆士蘭',
    stWA: 'WA — 西澳',
    stSA: 'SA — 南澳',
    stTAS: 'TAS — 塔斯馬尼亞',
    stACT: 'ACT — 首都領地',
    stNT: 'NT — 北領地',
    hintState: '高租金例外：VIC >A$900/週（無上限）、SA >A$800/週（6 週）、WA >A$1,200/週（無上限）。',
    lblRent: '每週租金 (AUD)',
    hintRent: '請輸入正數週租金（0.01–100000.00 AUD，勿加千分位逗號，最多小數 2 位）。',
    lblLease: '租約類型',
    leasePeriodic: '不定期（滾動續約）',
    leaseFixed: '定期租約期滿',
    hintLease: '影響房東與房客退租通知期（例如 NSW 定期 30 天 vs 不定期 90 天；VIC 定期 60 天 vs 90 天）。',
    lblPet: '租約含寵物',
    petNo: '無寵物',
    petYes: '有寵物',
    hintPet: '僅西澳（WA）允許額外收取寵物押金（租金 ≤A$1,200/週時上限 A$350），其餘各州均禁止。',
    saveToggle: '在此瀏覽器保存輸入',
    clearSaved: '清除已存資料',
    confirmClear: '確認清除？',
    cancelBtn: '取消',
    resultsHeading: '法定押金上限與通知期',
    copyBtn: '複製摘要',
    csvBtn: '匯出 CSV',
    shareBtn: '分享',
    printBtn: '列印 A4',
    kpiBond: '法定押金上限',
    kpiLandlord: '房東通知期',
    kpiTenant: '房客通知期',
    kpiRentRule: '漲租規定',
    breakdownHeading: '2026 法定明細',
    rowState: '州別與主管機關',
    rowBaseBond: '基本押金上限',
    rowPetBond: '寵物押金上限',
    rowTotalBond: '法定押金總上限',
    rowBondBasis: '押金計算依據',
    rowTenantNotice: '房客退租通知期',
    rowLandlordNotice: '房東終止通知期',
    rowNoGrounds: '無理由終止租約',
    rowRentNotice: '漲租書面通知期',
    rowRentFreq: '漲租頻率上限',
    bondUncapped: '無上限',
    tier4w: '4 週租金',
    tier1m: '1 個月租金（週租 × 52 ÷ 12，精確至分）',
    tier6w: '6 週租金（SA >A$800/週高租金門檻）',
    tierUncapped: '無法律上限（高租金例外）',
    petIncluded: '含西澳寵物押金 A$350.00',
    petProhibited: 'A$0.00（該州禁止另收寵物押金）',
    petNone: 'A$0.00（無寵物）',
    noGroundsBanned: '禁止（須具備法定正當理由）',
    noGroundsAllowed: '州法允許無理由終止',
    daysUnit: '天',
    monthsFreq: '每 {m} 個月最多一次',
    stCappedOk: '適用 2026 州住宅租賃法之法定押金上限。',
    stUncappedWarn: '高租金例外：該州超過門檻時無法律押金上限，由雙方議定。',
    stWaPetSuffix: ' 已計入西澳寵物押金上限 A$350.00。',
    errInvalidInput: '請修正標示欄位後再進行試算。',
    copied: '摘要已複製到剪貼簿。',
    shared: '乾淨網址已複製到剪貼簿。',
    copyFailed: '剪貼簿遭阻擋，請從下方文字框手動複製。',
    csvDone: 'CSV 已匯出。',
    manualCopyLabel: '剪貼簿無法使用，請全選並複製下方文字：',
    undoNotice: '已更新輸入值。',
    undoBtn: '復原',
    conflictNotice: '其他分頁修改了已保存的資料。',
    reloadLatest: '載入最新',
    overwriteSaved: '保留目前',
    corruptNotice: '無法讀取已保存資料，已回復預設值。',
    recoverDefaults: '處理',
    clearCorruptOnly: '僅清除損壞資料',
    resetInputsToo: '清除並重設輸入',
    clearFailedNotice: '無法清除瀏覽器儲存資料，請重試。',
    retryClear: '重試清除',
    sourcesHeading: '2026 法源依據與適用範圍',
    caveatText: '本工具依據 2026 澳洲各州與領地住宅租賃法（NSW、VIC、QLD、WA、SA、TAS、ACT、NT）於本機離線試算，不含商業租賃、寄宿屋或違約／欠租特殊通知期，非正式法律意見。',
    aboutBody: '澳洲租屋押金與退租期於瀏覽器 100% 本機離線運算，零網路追蹤，採用精確整數分位（HALF_UP）計算 2026 澳洲法定押金與通知期。',
    browserUpdates: '自動檢查線上更新',
    checkUpdate: '檢查更新',
    checking: '檢查中…',
    latest: '已是最新版本。',
    updated: '已下載更新，重新整理即可套用。',
    updateFailed: '檢查更新失敗，請連線後再試。'
  }
};

function matchLanguage(tag) {
  if (!tag) return null;
  const s = String(tag).toLowerCase().replaceAll('_', '-');
  if (s === 'zh-tw' || s === 'zh-hant' || s === 'zh-hk' || s === 'zh-mo') return 'zh-TW';
  if (s.startsWith('en')) return 'en';
  return null;
}

function detectLanguage(preferences, fallback) {
  const list = Array.isArray(preferences) ? preferences : [preferences, fallback];
  for (const tag of list) {
    const m = matchLanguage(tag);
    if (m) return m;
  }
  return 'en';
}


/* taione-brand-footer */
;(function(){
  var _b = {"en":{"author":"TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.","moreApps":"More apps by TaiOne ↗","feedback":"Report issue / suggestion / wish"},"zh-TW":{"author":"TaiOne，諧音「臺灣」。希望你喜歡這些小工具，也因此多喜歡臺灣一點。","moreApps":"查看 TaiOne 的其他應用程式 ↗","feedback":"回報問題／建議／敲碗"},"zh-CN":{"author":"TaiOne，谐音“台湾”。希望你喜欢这些小工具，也因此多喜欢台湾一点。","moreApps":"查看 TaiOne 的其他应用 ↗","feedback":"反馈问题／建议／许愿"},"ja":{"author":"TaiOne は「台湾」と響きが似ています。この小さなツールを気に入って、台湾のことも少し好きになってくれたらうれしいです。","moreApps":"TaiOne の他のアプリを見る ↗","feedback":"不具合報告・ご提案・リクエスト"},"ko":{"author":"TaiOne은 대만의 영어 이름인 Taiwan과 발음이 비슷해요. 이 작은 도구들이 마음에 드셨다면 대만도 조금 더 좋아해 주시면 좋겠어요.","moreApps":"TaiOne의 다른 앱 보기 ↗","feedback":"문제 신고 / 제안 / 새 앱 요청"},"es":{"author":"TaiOne suena a Taiwán. Si te gustan estas pequeñas herramientas, espero que también le tomes un poco más de cariño a Taiwán.","moreApps":"Más apps de TaiOne ↗","feedback":"Reportar problema / sugerencia / idea"},"pt":{"author":"TaiOne soa como Taiwan. Se você gostar destas pequenas ferramentas, espero que goste um pouquinho mais de Taiwan também.","moreApps":"Mais apps de TaiOne ↗","feedback":"Relatar problema / sugestão / ideia"},"fr":{"author":"TaiOne se prononce presque comme Taïwan. Si ces petits outils vous plaisent, j’espère qu’ils vous feront aimer Taïwan un peu plus.","moreApps":"Plus d’apps de TaiOne ↗","feedback":"Signaler un bug / suggestion / idée"},"de":{"author":"TaiOne klingt wie Taiwan. Wenn dir diese kleinen Helfer gefallen, hoffe ich, dass dir auch Taiwan ein wenig mehr ans Herz wächst.","moreApps":"Weitere Apps von TaiOne ↗","feedback":"Problem melden / Vorschlag / Wunsch"},"it":{"author":"TaiOne suona come Taiwan. Se questi piccoli strumenti ti piacciono, spero che ti facciano amare un po’ di più anche Taiwan.","moreApps":"Altre app di TaiOne ↗","feedback":"Segnala problema / suggerimento / idea"},"ru":{"author":"TaiOne созвучно слову «Тайвань». Надеюсь, если вам понравятся эти маленькие инструменты, Тайвань тоже станет вам чуточку ближе.","moreApps":"Другие приложения TaiOne ↗","feedback":"Сообщить о проблеме / идея / пожелание"},"tr":{"author":"TaiOne, Tayvan gibi okunuyor. Umarım bu küçük araçları beğenir ve Tayvan’ı da biraz daha seversiniz.","moreApps":"TaiOne’un diğer uygulamaları ↗","feedback":"Sorun bildir / öneri / yeni uygulama isteği"},"ar":{"author":"يُشبه نطق TaiOne اسم تايوان. إذا أعجبتك هذه الأدوات الصغيرة، فأتمنى أن تحبّ تايوان أكثر قليلًا أيضًا.","moreApps":"المزيد من تطبيقات TaiOne ↗","feedback":"الإبلاغ عن مشكلة / اقتراح / أمنية"},"hi":{"author":"TaiOne सुनने में ताइवान जैसा लगता है। उम्मीद है कि अगर आपको ये छोटे-छोटे टूल पसंद आएँ, तो ताइवान भी थोड़ा और प्यारा लगेगा।","moreApps":"TaiOne के अन्य ऐप ↗","feedback":"समस्या रिपोर्ट / सुझाव / नए ऐप का अनुरोध"},"bn":{"author":"TaiOne নামটি শুনতে তাইওয়ানের মতো। আশা করি এই ছোট ছোট টুলগুলো আপনার ভালো লাগলে তাইওয়ানকেও আরেকটু বেশি ভালো লাগবে।","moreApps":"TaiOne-এর অন্যান্য অ্যাপ ↗","feedback":"সমস্যা জানান / পরামর্শ / নতুন অ্যাপের অনুরোধ"},"id":{"author":"TaiOne terdengar seperti Taiwan. Jika Anda menyukai alat-alat kecil ini, semoga Anda juga makin menyukai Taiwan.","moreApps":"Aplikasi TaiOne lainnya ↗","feedback":"Laporkan masalah / saran / ide aplikasi"},"vi":{"author":"TaiOne nghe gần giống Taiwan, tên tiếng Anh của Đài Loan. Nếu bạn thích những công cụ nhỏ này, hy vọng bạn cũng sẽ yêu Đài Loan thêm một chút.","moreApps":"Ứng dụng khác của TaiOne ↗","feedback":"Báo lỗi / góp ý / đề xuất ứng dụng"},"th":{"author":"TaiOne ออกเสียงคล้ายกับคำว่าไต้หวัน ถ้าคุณชอบเครื่องมือเล็ก ๆ เหล่านี้ ก็หวังว่าคุณจะชอบไต้หวันมากขึ้นอีกนิดด้วย","moreApps":"แอปอื่น ๆ ของ TaiOne ↗","feedback":"แจ้งปัญหา / ข้อเสนอแนะ / ขอแอปใหม่"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _b[_k] || _b[_k.split('-')[0]] || _b.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.author) _add.author = _src.author;
      if (!_o.moreApps) _add.moreApps = _src.moreApps;
      if (!_o.feedback) _add.feedback = _src.feedback;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();


/* taione-share-result-i18n */
;(function(){
  var _sr = {"en":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-AU":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-CA":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-GB":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-NZ":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-SG":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"en-US":{"shareResult":"Share Result","shareCopied":"Result & link copied"},"zh-TW":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-HK":{"shareResult":"分享結果","shareCopied":"已複製試算結果與連結"},"zh-CN":{"shareResult":"分享结果","shareCopied":"已复制试算结果与链接"},"ja":{"shareResult":"結果を共有","shareCopied":"試算結果とリンクをコピーしました"},"ko":{"shareResult":"결과 공유","shareCopied":"계산 결과와 링크를 복사했습니다"},"de":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-AT":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"de-CH":{"shareResult":"Ergebnis teilen","shareCopied":"Ergebnis & Link kopiert"},"fr":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-BE":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CA":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"fr-CH":{"shareResult":"Partager le résultat","shareCopied":"Résultat et lien copiés"},"es":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"es-MX":{"shareResult":"Compartir resultado","shareCopied":"Resultado y enlace copiados"},"pt":{"shareResult":"Partilhar resultado","shareCopied":"Resultado e link copiados"},"pt-BR":{"shareResult":"Compartilhar resultado","shareCopied":"Resultado e link copiados"},"it":{"shareResult":"Condividi risultato","shareCopied":"Risultato e link copiati"},"nl":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"nl-BE":{"shareResult":"Resultaat delen","shareCopied":"Resultaat en link gekopieerd"},"sv":{"shareResult":"Dela resultat","shareCopied":"Resultat och länk kopierade"},"da":{"shareResult":"Del resultat","shareCopied":"Resultat og link kopieret"},"nb":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"no":{"shareResult":"Del resultat","shareCopied":"Resultat og lenke kopiert"},"pl":{"shareResult":"Udostępnij wynik","shareCopied":"Skopiowano wynik i link"},"ar":{"shareResult":"مشاركة النتيجة","shareCopied":"تم نسخ النتيجة والرابط"},"hi":{"shareResult":"परिणाम साझा करें","shareCopied":"परिणाम और लिंक कॉपी किए गए"},"id":{"shareResult":"Bagikan Hasil","shareCopied":"Hasil & tautan disalin"},"ms":{"shareResult":"Kongsi Hasil","shareCopied":"Hasil & pautan disalin"},"th":{"shareResult":"แชร์ผลลัพธ์","shareCopied":"คัดลอกผลลัพธ์และลิงก์แล้ว"},"vi":{"shareResult":"Chia sẻ kết quả","shareCopied":"Đã sao chép kết quả và liên kết"},"fil":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"tl":{"shareResult":"Ibahagi ang Resulta","shareCopied":"Nakopya ang resulta at link"},"ru":{"shareResult":"Поделиться","shareCopied":"Результат и ссылка скопированы"},"tr":{"shareResult":"Sonucu Paylaş","shareCopied":"Sonuç ve bağlantı kopyalandı"},"bn":{"shareResult":"ফলাফল শেয়ার করুন","shareCopied":"ফলাফল ও লিঙ্ক কপি হয়েছে"}};
  if (typeof messages === 'object' && messages) {
    for (var _k in messages) {
      if (!Object.prototype.hasOwnProperty.call(messages, _k)) continue;
      var _src = _sr[_k] || _sr[_k.split('-')[0]] || _sr.en;
      var _o = messages[_k];
      if (!_o || typeof _o !== 'object') continue;
      var _add = {};
      if (!_o.shareResult) _add.shareResult = _src.shareResult;
      if (!_o.shareCopied) _add.shareCopied = _src.shareCopied;
      if (Object.keys(_add).length) {
        if (Object.isExtensible(_o)) Object.assign(_o, _add);
        else if (Object.isExtensible(messages)) messages[_k] = Object.freeze(Object.assign({}, _o, _add));
      }
    }
  }
})();

if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
