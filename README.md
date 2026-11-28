# DeFi Interface Restrictions Monitor by cp0x

Live at [restricted.cp0x.com](https://restricted.cp0x.com/).

A public catalog of access restrictions in the official web interfaces of DeFi protocols: site-level geo-blocking,
feature and asset gating by country, wallet screening, VPN detection and Terms-of-Service exclusions. For every
interface the catalog records where the restriction is enforced (edge, frontend, a server API or the smart
contract itself), with links to the code paths, documents and API
responses the verdict is based on.

Live at [restricted.cp0x.com](https://restricted.cp0x.com). Built on the cp0x Permissionless Interface boilerplate (Berry MUI
template: React 19 + Vite + MUI 7). The site is read-only: there is no wallet connection and no on-chain action, and it makes
no third-party requests.

## Pages

- `/monitor` — ranking of the interfaces on EVM networks and of apps reached from them, such as Hyperliquid (the full catalog incl. Solana/Cosmos apps stays in `monitor/`): rating A/B/C/D/n/a by number of restrictions, one row per official interface version (legacy versions at the bottom, defunct ones hidden), mechanisms, screening provider and layer, frontend code status; filters by category, chain, level, layer, mechanism and open-source-only
- `/monitor/:id` — interface card: repository, each mechanism with countries and fail mode, Terms of Service summary, notes, live checks, evidence links pinned to the repository branch; for protocols with several versions also the version label, a legacy notice and links to the other versions (Aave V3 / V4, Notional Exponent / V3 / V2, …)
- Country filter on `/monitor` (multi-select, `?country=UA,US`) — keeps only the interfaces that restrict at least one selected country (blocked, close-only, feature-limited, regional or ToS only) and adds a column with each verdict and its basis; chips above the table narrow by restriction type. The standalone `/country` page is hidden (`SHOW_COUNTRY_PAGE` in `src/views/monitor/constants.ts`); `/country/XX` links redirect to `/monitor?country=XX`
- `/summary` — charts over the collected data: rating mix, which restrictions are enforced vs written only in the Terms, most blocked countries, wallet-screening layers and providers, and which categories and networks are the most permissionless (share without restrictions, average restrictions where there are any, maximum). Plain SVG/CSS charts, no chart library; numbers come from `src/utils/summary.ts`
- `/methodology` — rating rule, versions, status vocabulary, layers, country rules, detection typology, live-check caveats and limitations

## Data

The dataset lives in [`monitor/data/interfaces.json`](monitor/data/interfaces.json) (schema v2, hand-maintained, every claim backed by evidence).
The web app loads the generated site files in [`src/data/`](src/data/): `monitor.json` (the dashboard, one row per interface with only what the table, its country filter and the summary show) and `interfaces/<id>.json` (the whole record of one interface, loaded when its page opens); filtered to EVM networks (an app on its own chain is included when its `networks[]` lists EVM networks); the report
and the CSV snapshot in [`monitor/out/`](monitor/out/) cover the whole catalog, the version the site shows (with its checks and evidence) is [`monitor/current/`](monitor/current/), and previous versions live in [`monitor/archive/`](monitor/archive/) as `<scanned>_<archived>/` (`pnpm monitor:update`, see [`monitor/docs/updating.md`](monitor/docs/updating.md)). Only what the site shows, with the same history, is published in [`dataset/`](dataset/README.md): the place for bots and other sites.

```
monitor/data/interfaces.json + observations.json ──(pnpm monitor:build)──▶ monitor/out/report.md + interfaces.csv (the collected data, derived)
                                                                         └▶ src/data/monitor.json + src/data/interfaces/<id>.json (what the site loads; checked against the collected data)
```

`pnpm monitor:build` validates the data (enums, ISO country tokens, repository consistency), computes `level` (rating by number of technical restrictions (each blocked country/region once + one per feature gate, wallet screening, VPN detection, KYC; ToS-only terms not counted): A 0 (none), B 1–5, C 6–20, D > 20, n/a when nothing could be determined), `restrictions`,
`category_group` and `chain_tags`, and writes all three outputs. It needs Python ≥ 3.9 (standard library
only) and is a maintainer tool: `pnpm build` never runs it. See [`monitor/README.md`](monitor/README.md) for the
schema, the static scanner and the evidence verifier, [`monitor/docs/roadmap.md`](monitor/docs/roadmap.md) for the
monitor architecture (live probes, proxies, mock wallet, scoring, alerts) and
[`monitor/prompts/auditor-agent.md`](monitor/prompts/auditor-agent.md) for the LLM auditor prompt.

Independent reproduction: [`research/`](research/) turns every restriction the site counts into a check against its
primary source (code at a pinned commit, the production bundle, docs/Terms/press with Wayback fallback, public APIs
with a sanctioned vs a control wallet, live requests from a country through a proxy) and rebuilds the table without
reading the site's data: `pnpm research:all` writes `research/out/report.md` and `research/out/table.csv` and compares
them with `src/data/monitor.json`. Stdlib Python, no browser, no AI. How to run it:
[`research/README.md`](research/README.md); methodology: [`research/METHODOLOGY.md`](research/METHODOLOGY.md).

## Languages

The site is published in English and Simplified Chinese. The language is part of the URL: English pages keep their
paths (`/monitor`, `/monitor/aave`, `/methodology`), Chinese pages live under `/zh` (`/zh/monitor`, `/zh/monitor/aave`,
`/zh/methodology`). The EN / 中文 dropdown in the header links to the same page in the other language; the last
choice is remembered and used only for `/` (browsers with a Chinese locale start in Chinese).

Strings live in `src/i18n/en.ts` (reference) and `src/i18n/zh.ts`, which is typed against it, so a missing translation
fails `pnpm build`; components read them through `useI18n()`, whose `path()` keeps internal links in the current
language. Protocol descriptions have a `description_zh` field in `monitor/data/interfaces.json`; technical fields quoted
from sources (mechanism details, providers, notes, evidence) stay in English.

## SEO and deployment

The same site files are served as plain JSON with CORS open, so another site can load the data by URL without rebuilding:
`/monitor.json` (the dashboard rows) and `/<id>.json` (one interface's whole record, e.g. `/aave.json`); in development the
dev server answers the same paths. The same files, with past versions, are in the repository under [`dataset/`](dataset/README.md).

`pnpm build` prerenders every public route from the site files in `src/data/` (Vite plugin in `vite.config.mts`, code in
`src/seo/prerender.ts`), so crawlers and link previews get real HTML without running JavaScript:

- for each language (English at the root, Chinese under `zh/`): `monitor.html` (catalog table with links to every
  interface), `methodology.html` and `monitor/<id>.html` per interface, plus `index.html` / `zh.html` for `/` and `/zh`.
  Every page has its own `<title>`, meta description, `<html lang>`, canonical, `hreflang` alternates (`en`, `zh-Hans`,
  `x-default` → English), Open Graph/Twitter tags with `og:locale`, JSON-LD with `inLanguage` (`Dataset` + `WebSite` on
  the catalog, `WebPage` + `BreadcrumbList` elsewhere) and a static copy of the content in that language;
- `404.html` (`noindex`), `robots.txt`, `sitemap.xml` (every language version with `xhtml:link` hreflang alternates),
  `og-image.png`.

The app replaces the static content when it starts, and `src/seo/usePageMeta.ts` keeps `<head>` in sync during
client-side navigation.

The public origin comes from `VITE_SITE_URL` (`https://restricted.cp0x.com` in `.env.production` and the Dockerfile); without it `sitemap.xml`, canonical URLs, hreflang and `og:url` are skipped (the build warns):

```bash
pnpm build                                              # uses VITE_SITE_URL=https://restricted.cp0x.com from .env.production
docker build .                                          # same default; override with --build-arg VITE_SITE_URL=...
VITE_SITE_URL=https://your.domain docker compose up -d --build   # linux/amd64 image on http://localhost:4173
```

Serve the routes as clean URLs without a single-page rewrite, so that `/monitor/aave` returns `monitor/aave.html` and
unknown paths return `404.html` with status 404:

- Docker: `serve dist -c ../serve.json` (already in the `Dockerfile`; `serve.json` enables clean URLs, disables directory listing, and caches `/assets` for a year);
- nginx: `try_files $uri $uri.html =404; error_page 404 /404.html;`;
- Netlify, Cloudflare Pages and GitHub Pages serve `.html` clean URLs and `404.html` out of the box.

## Getting Started

```bash
pnpm install
pnpm start        # dev server on http://localhost:3000
pnpm build        # tsc + vite build
pnpm lint         # eslint + prettier
pnpm knip         # unused files / exports
```

Updating the catalog:

```bash
# edit monitor/data/interfaces.json, then
pnpm monitor:build
pnpm build
```

Adding a protocol: short step-by-step guide in [`monitor/ADD_PROTOCOL.md`](monitor/ADD_PROTOCOL.md).

## Application Links
- Permissionless interfaces: [pi.cp0x.com](https://pi.cp0x.com/)
- Twitter: [@cp0xdotcom](https://x.com/cp0xdotcom)
- Telegram: [@cp0xdotcom](https://t.me/cp0xdotcom)

## Contributions

For steps on local deployment, development, data changes and code contribution, please see [CONTRIBUTING](./CONTRIBUTING.md).
