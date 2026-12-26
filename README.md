# AU Rental Bond & Notice

Live app (once published): <https://peterkuo.github.io/au-bond-notice/>

An offline-first Australian residential tenancy calculator covering all 8 states and territories (**NSW, VIC, QLD, WA, SA, TAS, ACT, NT**). Instantly compute legal rental bond caps (including high-rent thresholds and WA's pet bond rule), 12-month / 6-month rent increase limits, and tenant/landlord notice periods with calculated earliest dates.

## Features

- **State-by-State Bond Caps**: 4-week standard caps, VIC 1-month (`weekly × 52 ÷ 12`) & >$900/wk uncapped rule, SA >$800/wk 6-week cap, WA >$1,200/wk uncapped rule & up to $350 pet bond (March 2026 update), plus QLD/NSW/TAS/ACT/NT universal 4-week caps.
- **Rent Increase Guardrails**: 12-month limit across 7 jurisdictions (6-month outlier in NT), minimum written notice (30 / 56 / 60 / 90 days), mandatory form alerts (VIC, WA), and ACT 110% Canberra Rent CPI threshold note.
- **Notice Period & Date Calculator**: Computes earliest tenant vacate dates, landlord vacate dates, no-grounds termination status, and next eligible rent increase dates using UTC-safe calendar arithmetic.
- **Zero-Upload Privacy**: All inputs stay in local browser storage (`localStorage`); no accounts, no servers, no third-party CDNs.

> **Disclaimer**: Local estimate only (Australia 2025–2026 tenancy rules). Not formal legal, tax, or financial advice. Always confirm with your state or territory tenancy authority before serving notices.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/au-bond-notice/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input and actions. Local previews, offline launches and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it. Both modes can use their last complete copy offline.

With the page focused, use Ctrl+S, ⌘S or **? → Download offline HTML** to save a standalone single-file HTML copy.

For iPhone and iPad, use Safari’s Share menu and Add to Home Screen. For Android phones and tablets, open Chrome’s menu and choose Install or Add to Home screen.

The interface uses English (`en`) as the primary Australian tenancy language; unsupported browser locales fall back to English.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
