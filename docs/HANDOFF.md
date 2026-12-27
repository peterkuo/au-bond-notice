# au-bond-notice 接手紀錄

## 專案定位與地區標記
- **產品名稱**：澳洲各州租屋押金與退租期（AU Rental Bond & Notice）
- **Slug / 預期 Repo**：`au-bond-notice` / `peterkuo/au-bond-notice`
- **地區分類**：**(A) 類硬地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`AU`**（公開清單 `webApps` 標記 `data-region="AU"`）。
- **語系政策**：產品內文 UI 支援 `[en]`（首選語系不支援時自動回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並附澳洲地區標示（`AU`／澳洲／オーストラリア等）。
- **目前版本**：`v002 · Beta`（`version.js` 為 `v002`，頁首純文字低調顯示 `v002 · Beta by TaiOne`；已封存 `history/v001.html`）。

## 檔案分工、資料保存與離線單檔
- `calc.js`：澳洲 8 州／領地（NSW, VIC, QLD, WA, SA, TAS, ACT, NT）押金上限、高租門檻、寵物押金、調漲頻率與退租通知期純運算引擎（含 UTC 安全日期加減與閏年／月底夾緊）。
- `app.js`：`localStorage` 保存使用者設定（鍵名 `au-bond-notice.state.v1` 與 `au-bond-notice.language`），損毀 JSON 自動安全回退預設值，含 SVG 通知期對比圖、Reset + Undo Toast、剪貼簿摘要複製與 `?` 快捷鍵。
- `index.html` / `style.css`：R053 將 `#share` 置於「？」彈窗頂端、`#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback` 置於「？」彈窗底部；`#toast` 採 `popover="manual"`。
- `tools/icons.mjs` 產生 180/192/512 PNG 圖示；`tools/prepare-preview.mjs` 確認 `v001` 並產出零 CDN 單檔 `offline.html`（保留 `#moreApps` 與 `#feedback` 雙精確白名單外部連結與完整 MIT License）。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs au-bond-notice --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs au-bond-notice
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **本機 Git**：獨立倉庫於 `C:\projects\webApp\au-bond-notice`（分支 `main`），已完成乾淨本機 `git commit`（`feat(au-bond-notice): initial v001 Beta release`）。
- **遠端與 Pages 狀態**：**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（依 GH 單線發布解耦規範，開發對話不執行 `gh repo create` 或 `git push`）。
- **預期公開網址**：`https://peterkuo.github.io/au-bond-notice/`（Public，`main` `/` 根目錄部署，公開清單標記 `data-region="AU"` 與 `Beta` 標籤）。
- **Local 測試清單**：已透過 `catalog.mjs --add au-bond-notice "AU Rental Bond & Notice"` 登記至 `webapp-kit/catalog.local`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`192.png`、`512.png`）
- `node tools/prepare-preview.mjs`：PASS（`Preview v001`，產出零 CDN 單檔 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 8 州／領地押金高租門檻、WA 寵物押金、12m/6m 調漲與通知期數學驗證、`en` 回退、18 語系 `directory-names.json`、雙導流放置與白名單、SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs au-bond-notice --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs au-bond-notice`（於 `concurrency-gate` 槽位保護下執行）：PASS（5/5 gates）
- 無頭 Edge CDP 深度互動與 Hit-Test（`1280×800` 與 `390×844`、手機按鈕全數 ≥ 44×44px、VIC/WA/SA 切換與高租計算、Reset+Undo、Help 彈窗 `#moreApps`/`#share`、`file://offline.html`）：PASS（0 溢位、0 遮擋、0 執行期錯誤）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考（Australia 2025–2026 rules），非正式法律／稅務／財務意見」。
- 法規來源：NSW Fair Trading、Consumer Affairs Victoria (CAV)、RTA Queensland、Consumer Protection WA（含 2026 年 3 月起寵物押金上限調整為 $350）、CBS South Australia（>$800/wk 適用 6 週押金）、CBOS Tasmania、Access Canberra (ACT) 與 NT Consumer Affairs。

## 已知限制與下一步
- 各州特定違約（breach / rent arrears）或特殊房型（boarding houses / rooming accommodation）之縮短通知期未列入一般住宅試算，已於免責聲明提醒以各州主管機關最新條文與租約為準。
- 下一步：由「GH 發布員」依序建倉 `peterkuo/au-bond-notice`、推送 `main`、啟用 GitHub Pages 並投遞 `directory-queue`（標記 `data-region="AU"`、`Beta`）；日後轉正前可補 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T18:56:16.320Z
- **GitHub 儲存庫**：https://github.com/peterkuo/au-bond-notice（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/au-bond-notice/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs au-bond-notice --sync --queue` 投遞至 `webApps` 待合批收錄。

## Wave 3 底線修繕紀錄（v002）
- 補齊全域 `[hidden] { display: none !important; }`（R105）與 `#toast:not(:popover-open):not(.show) { display: none }`（R154）。
- 統一 `locales.js` 與 `app.js` 佔位符語法（`${rent}` / `${thresh}` / `${pet}` → `{rent}` / `{thresh}` / `{pet}` 並於呼叫端補 `$`，畫面輸出不變，消除 R149 錯位與混用警告）。
- 封存 `v001`（`d6250d2`）至 `history/v001.html`，重建 `offline.html`；`verify.mjs` 19/19 PASS、`stability-lint` 0 error、`stability-smoke` 8/8 gates PASS。
