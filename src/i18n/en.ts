// English UI strings: the reference catalog. zh.ts must provide the same keys (enforced by the Messages type).
// Label maps come from views/monitor/constants.ts, which the build-time prerender also uses.
import type { CountryStatus } from '../types/restrictions';
import {
  BASIS_DESCRIPTIONS,
  BASIS_LABELS,
  CATEGORY_GROUP_LABELS,
  CONFIDENCE_LABELS,
  COUNTRY_STATUS_DESCRIPTIONS,
  COUNTRY_STATUS_LABELS,
  FAIL_LABELS,
  LAYER_DESCRIPTIONS,
  LAYER_LABELS,
  LEVEL_DESCRIPTIONS,
  LEVEL_LABELS,
  MECHANISM_LABELS,
  OBS_STATE_LABELS,
  PROXY_TYPE_LABELS,
  REPO_STATE_LABELS,
  STATUS_DESCRIPTIONS,
  STATUS_LABELS,
  TOS_US_LABELS,
  VPN_LABELS
} from '../views/monitor/constants';

const labels = {
  LEVEL_LABELS,
  LEVEL_DESCRIPTIONS,
  STATUS_LABELS,
  STATUS_DESCRIPTIONS,
  LAYER_LABELS,
  LAYER_DESCRIPTIONS,
  FAIL_LABELS,
  VPN_LABELS,
  REPO_STATE_LABELS,
  TOS_US_LABELS,
  COUNTRY_STATUS_LABELS,
  COUNTRY_STATUS_DESCRIPTIONS,
  BASIS_LABELS,
  BASIS_DESCRIPTIONS,
  CATEGORY_GROUP_LABELS,
  OBS_STATE_LABELS,
  PROXY_TYPE_LABELS,
  MECHANISM_LABELS,
  CONFIDENCE_LABELS,
  /** Sub-national region names; English comes from the dataset (meta.regions). */
  REGION_LABELS: {} as Record<string, string>
};

export const en = {
  htmlLang: 'en',
  /** Locale for Intl APIs (country names, sorting). */
  intlLocale: 'en',
  labels,
  layout: {
    home: 'Home',
    permissionless: 'Permissionless Interfaces',
    referrals: 'cp0x Referrals',
    menu: 'Menu',
    skip: 'Skip to content',
    sections: 'Sections',
    mainNav: 'Main',
    tabs: { monitor: 'Monitor', country: 'By country', summary: 'Summary', methodology: 'Methodology' },
    language: 'Language',
    homeLogo: 'cp0x DeFi Interface Restrictions Monitor, home',
    support: 'Support cp0x',
    telegram: 'cp0x on Telegram',
    twitter: 'cp0x on X (Twitter)',
    github: 'cp0x on GitHub',
    product: 'Restrictions Monitor',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    siteLinks: 'Site links',
    copied: 'Copied',
    copyFailed: 'Failed to copy address',
    copyAddress: (address: string) => `Copy address ${address}`,
    openSource: 'Open source'
  },
  pageTitle: {
    monitor: 'DeFi Interface Restrictions Monitor | cp0x',
    methodology: 'Methodology: how DeFi interface restrictions are checked | cp0x',
    summary: 'Summary: DeFi interface restrictions in charts | cp0x',
    iface: (name: string, level: string) => `${name} geo-blocking & wallet screening (rating ${level}) | cp0x`,
    notFound: 'Page not found | cp0x'
  },
  monitor: {
    title: 'Official DeFi interfaces: who restricts what',
    intro: (shown: number, total: number, date: string) =>
      `Official DeFi interfaces rated by the technical restrictions they enforce: the fewer, the better. Click a row for the evidence. Snapshot of ${date}.`,
    search: 'Search',
    searchPlaceholder: 'Name or domain',
    category: 'Category',
    network: 'Network',
    level: 'Rating',
    screeningLayer: 'Screening layer',
    country: 'Country',
    restrictedIn: (flags: string) => `Restricted in ${flags}:`,
    hasMechanism: 'Has mechanism:',
    openOnly: 'Open-source frontends only',
    tableLabel: 'interface restrictions table',
    cols: {
      iface: 'Interface',
      category: 'Category',
      level: 'Rating',
      geo: 'Geo Block',
      feature: 'Feature Block',
      screening: 'Wallet screening',
      vpn: 'VPN',
      code: 'Code',
      official: 'Official app',
      permissionless: 'Permissionless app'
    },
    multiCountry: (flags: string) => `${flags} restrictions`,
    sortBy: 'Sort by',
    reverseOrder: 'Reverse the order',
    countries: (n: number) => `${n} ${n === 1 ? 'country' : 'countries'}`,
    closeOnly: (n: number) => `${n} close-only`,
    empty: 'No interfaces match the current filters.',
    showing: (shown: number, total: number) => `Showing ${shown} of ${total} interfaces`,
    rows: 'Rows',
    legendToggle: 'How to read the table',
    methodologyLink: 'Full methodology →',
    restrictionsTip: (n: number, countries: number, mechanisms: string) =>
      n === 0
        ? 'No technical restriction found (terms written only in the ToS are not counted)'
        : `${n} restriction${n === 1 ? '' : 's'}: ${[countries ? `${countries} countr${countries === 1 ? 'y' : 'ies'}` : '', mechanisms].filter(Boolean).join(' + ')}`
  },
  tiles: {
    interfaces: 'Interfaces',
    open: 'Open frontend',
    closed: 'Closed frontend',
    permissionless: 'Permissionless via cp0x'
  },
  legend: {
    level:
      'Fewer restrictions, better rating: A none, B 1–5, C 6–20, D more than 20; n/a if nothing could be determined. The number shows how many were counted.',
    geo: 'The whole site or trading is blocked for some countries.',
    feature: 'The site works, but some features or assets are hidden by country.',
    screening: 'The wallet is checked against sanctions lists; the caption shows where.',
    vpn: 'Whether VPN or Tor users are detected or blocked.',
    code: 'Public frontend repository.',
    official: 'The official interface.',
    permissionless: 'Our permissionless interface from pi.cp0x.com; these rows are listed first.',
    legacy: 'An older version the protocol is phasing out; listed at the bottom',
    vpnDetect: 'VPN or Tor users are recognised and get a limited mode or a warning',
    vpnBlock: 'VPN or Tor users are refused access'
  },
  chips: {
    regions: 'Regions',
    basis: 'Basis',
    liveProbe: (date: string, proxy: string, state: string, http: string, url: string) =>
      `Live probe ${date} via ${proxy} proxy: ${state} (HTTP ${http}, ${url})`,
    disagrees: ' — disagrees with the static verdict',
    probed: (date: string) => `probed ${date}`,
    conflict: 'conflict',
    servedNotEdge: ' (landing page served: the block is not at the edge)',
    disagreesShort: ' (disagrees with the static verdict)',
    more: (n: number) => `+${n} more`,
    less: 'show less',
    nothing: 'Nothing recorded.',
    noEvidence: 'No evidence recorded.',
    frontendCodeOf: (name: string) => `Frontend code of ${name}`,
    legacy: 'legacy'
  },
  iface: {
    notFound: 'Interface not found',
    notFoundText: (id: string) => `There is no interface with id “${id}” in the catalog.`,
    back: 'Back to the monitor',
    loading: 'Loading the record…',
    all: 'All interfaces',
    legacyTitle: 'Legacy version',
    otherVersions: 'Other versions of this protocol',
    frontendCode: 'Frontend code',
    altPrefix: 'Permissionless alternative:',
    lastCommit: (date: string) => ` · last commit ${date}`,
    confidence: 'Confidence',
    checked: 'Checked',
    howEnforced: 'How it is enforced',
    blockedCountries: 'Blocked countries',
    closeOnlyCountries: 'Close-only countries',
    scope: 'Scope',
    assetFilter: 'Asset filter',
    affected: 'Affected countries',
    provider: 'Provider / endpoint',
    whereRuns: 'Where it runs',
    failMode: 'Fail mode',
    note: 'Note',
    kycScope: 'What is gated',
    tos: 'Terms of Service',
    usPersons: 'US persons',
    document: 'Document',
    notFoundDoc: 'Not found',
    lastUpdated: 'Last updated',
    restrictedAsWritten: 'Restricted jurisdictions (as written)',
    named: 'Named jurisdictions',
    allInGeoBlock: (n: number) => (n === 1 ? 'Listed under Geo Block above' : `All ${n} are listed under Geo Block above`),
    namedOnlyInTerms: 'Named only in the Terms',
    blockedNotNamed: 'Blocked, not named in the Terms',
    notes: 'Notes',
    noNotes: 'No notes.',
    repoStatus: 'Repository status',
    liveChecks: 'Live checks',
    noLive: 'No live checks recorded.',
    egress: 'Egress',
    probeEndpoints: 'Probe endpoints',
    apiProbes: 'API probes',
    observations: 'Live observations by country',
    notProbed: 'No live check from individual countries yet.',
    obsCols: { country: 'Country', vantage: 'Vantage', target: 'Target', result: 'Result', http: 'HTTP', when: 'When' },
    landing: 'landing page',
    geoEndpoint: 'geo endpoint',
    apiProbe: 'protocol API',
    evidence: 'Evidence',
    pathsNote: (date: string) => `Paths are relative to the repository root at the default branch on ${date}.`,
    tosCountries: 'Countries named in the ToS:',
    /** Shown only when technical fields stay in the source language. */
    dataNote: ''
  },
  seo: {
    siteName: 'DeFi Interface Restrictions Monitor',
    ogSiteName: 'DeFi Interface Restrictions Monitor by cp0x',
    langName: 'English',
    noscript: 'Filters and sorting need JavaScript; the full catalog is shown below.',
    monitorDescription: (n: number, withAlt: number) =>
      `Which official DeFi interfaces geo-block countries, screen wallets or hide features: ${n} apps ranked A–D with evidence, per-country status and ${withAlt} permissionless alternatives.`,
    summaryDescription:
      'Charts of geo-blocking, wallet screening and VPN checks across official DeFi interfaces: ratings, most blocked countries, screening providers, and the most permissionless categories and networks.',
    methodologyDescription:
      'How the monitor checks DeFi interfaces: ratings A–D by number of restrictions, status values, where screening runs, per-country rules, live proxy probes and limitations.',
    notFoundDescription: 'This page does not exist in the DeFi Interface Restrictions Monitor.',
    ifaceDescription: (name: string, summary: string, level: string, alt: string) =>
      `${name}: ${summary}. Rating ${level}.${alt ? ` Permissionless alternative: ${alt}.` : ''} Evidence, countries and notes.`,
    ifacePageName: (name: string) => `${name}: access restrictions of the official interface`,
    datasetName: 'Access restrictions in official DeFi interfaces',
    datasetDescription:
      'Catalog of geo-blocking, feature and asset gating, wallet screening and VPN detection in the official web interfaces of DeFi protocols on or reached from EVM networks, with the enforcement layer and evidence for every claim.',
    summary: {
      geoBlocks: (n: number) => `geo-blocks ${n} countries`,
      geoBlocksSite: 'geo-blocks the site',
      geoReported: 'reported geo-block',
      geoTos: 'geo-block only in its ToS',
      closeOnly: (n: number) => `close-only in ${n} more`,
      feature: 'hides features or assets by country',
      screens: (layer: string) => `screens wallets${layer ? ` (${layer})` : ''}`,
      vpnBlock: 'blocks VPN users',
      vpnDetect: 'detects VPN users',
      kyc: 'requires KYC',
      none: 'no technical restriction found',
      sep: '; '
    },
    /** Max characters of a meta description (CJK glyphs are about twice as wide). */
    descriptionMax: 160,
    restrictionsTitle: 'Restrictions',
    levelSentence: (level: string, description: string) => `Rating ${level}: ${description}.`,
    legacySentence: (note: string) => `Legacy version: ${note}`,
    checked: (date: string) => `Checked ${date}.`,
    countries: 'Countries',
    closeOnlyList: 'Close-only',
    /** Punctuation used when the prerender joins labels and values. */
    colon: ': ',
    stop: '. ',
    listSep: ', ',
    comma: ', '
  },
  summary: {
    title: 'Summary',
    intro: (n: number, legacy: number, date: string) =>
      `Charts over the ${n} current official interfaces (${legacy} legacy versions left out). Snapshot of ${date}.`,
    tiles: {
      interfaces: 'Interfaces',
      clean: 'No restrictions',
      cleanOf: (clean: number, rated: number) => `${clean} of ${rated} rated`,
      restricted: 'With restrictions',
      avg: 'Avg restrictions',
      avgNote: 'where there are any',
      max: 'Most restrictions',
      countries: 'Countries blocked',
      countriesNote: 'by at least one interface'
    },
    ratingTitle: 'Rating',
    ratingCenter: 'interfaces',
    mechanismsTitle: 'Which restrictions are enforced',
    mechanismsNote: 'Enforced = confirmed or reported in practice; ToS only = written in the terms but not enforced.',
    states: { enforced: 'enforced', tos_only: 'ToS only', none: 'not found', unknown: 'n/a' } as Record<string, string>,
    countriesTitle: 'Most blocked countries',
    countriesNote:
      'Interfaces that block the site, trading or a feature there. The dashed outline shows how many Terms of Service name the country. Click a country to filter the monitor.',
    site: 'site or trading',
    feature: 'features only',
    tos: (n: number) => `ToS ${n}`,
    screeningTitle: 'Wallet screening',
    screenedCenter: 'screen wallets',
    layerTitle: 'Where it runs',
    providersTitle: 'Who screens',
    providersNote: 'One interface can use several sources.',
    providers: {
      trm: 'TRM Labs',
      chainalysis: 'Chainalysis',
      hypernative: 'Hypernative',
      hermod: 'Hermod (zeroShadow)',
      hackbounty: 'HackBounty',
      list: 'Static address list',
      undisclosed: 'Undisclosed / own service'
    } as Record<string, string>,
    categoryTitle: 'By category: which is the most permissionless',
    networkTitle: 'By network',
    networkNote: (n: number) => `Networks with at least ${n} interfaces; an interface counts in every network it supports.`,
    cols: {
      category: 'Category',
      network: 'Network',
      interfaces: 'Interfaces',
      ratings: 'Ratings',
      clean: 'No restrictions',
      avg: 'Avg restrictions',
      max: 'Max'
    },
    codeTitle: 'Frontend code',
    open: 'open source',
    closed: 'closed',
    cp0xTitle: 'Permissionless via cp0x',
    cp0xCenter: 'restricted',
    cp0xCovered: 'have a cp0x version',
    cp0xNot: 'no cp0x version yet',
    notes:
      'Shares leave out interfaces that could not be rated (?). Averages count only interfaces with at least one restriction; zeros are left out. The maximum names the interface.'
  },
  method: {
    title: 'Methodology',
    intro: (date: string, shown: number, total: number) =>
      `The catalog answers one question per interface: what does the official frontend or backend block, for whom, by which mechanism and where is it enforced. Snapshot of ${date}. The site shows EVM networks and apps on their own chains reached from them (Hyperliquid, Lighter, Extended): ${shown} of ${total} interfaces in the full catalog; Solana, Cosmos and other apps without an EVM network stay in \`monitor/data\` and in the report. Only observation: nothing is bypassed, nothing is signed, no transactions are sent.`,
    levelsTitle: 'Rating',
    levelsNote:
      'The rating counts the technical restrictions of the official interface: every country or region where the site, trading or a feature is blocked counts once, and each feature or asset gate, wallet screening (by API or contract), VPN detection and KYC requirement counts once more. Restrictions written only in the Terms of Service are not counted. Fewer restrictions, better rating: A none, B 1–5, C 6–20, D more than 20; n/a when nothing could be determined.',
    versionsNote:
      'Versions: every official interface of a protocol version is its own row (for example Aave V3 at app.aave.com and Aave V4 at pro.aave.com). An older version is marked legacy only when the protocol itself phases it out (a deprecation notice, a move to a v2-/v3- subdomain or an announced wind-down); legacy rows are listed at the bottom. Interfaces that no longer work are kept in the catalog but not shown here.',
    statusTitle: 'Status values',
    layerTitle: 'Where screening runs (layer)',
    layerNote:
      'The layer is where the check actually runs, as found in the code or in a live request. When an interface checks in several places, the deepest one is shown: smart contract, then API, then frontend.',
    countryTitle: 'Status for a country',
    countryRules: {
      blocked: 'The country is in the list of a confirmed or reported site-level geo-block.',
      close_only: 'The country is in a close-only tier of a site-level geo-block (Polymarket).',
      feature_limited:
        'The country is in the list of a confirmed feature or asset gate, or the interface limits US persons to some products.',
      regional:
        'Only sub-national regions of the country are listed (Crimea, Donetsk, Luhansk, Kherson, Zaporizhzhia, New York, Ontario, …).',
      tos_only: 'The country is named in the Terms of Service, or US persons are excluded there, and no enforcement was found.',
      unknown: 'Geo-blocking was not assessed (closed code), or a block is confirmed but the country list is not published.',
      ok: 'None of the above; wallet screening and VPN detection may still apply.'
    } as Record<CountryStatus, string>,
    countryNote:
      'Rules are applied in this order and the first match wins. Each verdict carries its basis: observed (live probe from that country through a verified proxy), confirmed (code, live check or official documentation), reported (press or users), ToS (Terms of Service only) or inferred (nothing found; a closed frontend may hide more). A live observation that shows a block confirms a static blocked / close-only / feature-limited verdict and overrides anything weaker; the protocol’s API answering “no restriction” (or, failing that, a served landing page) upgrades “n/a” or “no restriction found” to an observed verdict; any other disagreement is shown as a conflict with both sides visible. Country lists are ISO 3166-1 codes; group terms such as “all of the EU” were expanded explicitly, while “sanctioned jurisdictions” or “FATF high-risk” stay as free text and do not produce a match.',
    detectTitle: 'How mechanisms are detected',
    detectCols: { layer: 'Layer', signal: 'Signal', examples: 'Examples' },
    typology: [
      {
        layer: 'Edge / CDN',
        detect:
          'HTTP 403/451/302 by country before any JavaScript; netlify.toml conditions.Country, Next.js middleware req.geo, cf-ipcountry, x-vercel-ip-country',
        examples: 'Hop (451), Ambient (302 → /blocked.html), Euler (451 on /api), marginfi'
      },
      {
        layer: 'Client-side geo check',
        detect:
          'A JavaScript request to a geo API: api.country.is, free.freeipapi.com, */geo/country, /api/geoblock, geolocation.*.workers.dev',
        examples: 'CoW, Venus, Beefy, Polymarket, Drift, Notional, Sushi'
      },
      {
        layer: 'Operator geo service with feature flags',
        detect: 'The response carries isRegionRestricted / gatedFeatures / limited',
        examples: 'Sky (/ip/status, geo-config), Uniswap compliance v2, Lido /api/geo'
      },
      {
        layer: 'VPN detection',
        detect: 'is_vpn, vpnapi.io, IPQS; Tor exit flag',
        examples: 'Sky (detect → ToS signature), Euler (logged), Liquity (optional), Lido (Tor → limited)'
      },
      {
        layer: 'Wallet screening, external API',
        detect: 'A request carrying the address right after wallet connect',
        examples: 'TRM (Sushi, 1inch, Aave historically), Hypernative (Balancer), Elliptic (dYdX), Chainalysis Entity (Synapse)'
      },
      {
        layer: 'Wallet screening, on-chain',
        detect: 'eth_call isSanctioned() on the Chainalysis oracle 0x40C5…C8fb',
        examples: 'Notional, Safe, CoW backend'
      },
      {
        layer: 'Static list',
        detect: 'An array of addresses in the bundle',
        examples: 'Compound, Ambient, wormhole-connect, Hop (optional)'
      },
      {
        layer: 'Asset restrictions',
        detect: 'Token deny-list or RWA lists by country',
        examples: 'Uniswap, CoW, Beefy, Venus, Sushi, Curve (content blacklist)'
      }
    ],
    detectNote:
      'Open frontends were cloned and scanned for geo and screening signals (ripgrep rules, then manual reading of every hit that made it into the catalog). Closed frontends rely on documentation, the Terms of Service and public endpoints found in SDKs. Transaction security scanners (Blockaid, Web3 Antivirus) and Hypernative Guard are user protection, not compliance screening, and are not counted.',
    liveTitle: 'Live checks',
    liveP1: (note: string) =>
      `Public screening endpoints found in the code were queried with a sanctioned test address and two control addresses. The sanctioned address is ${note}.`,
    liveP2: (egress: string) =>
      `Egress of the initial snapshot: ${egress}. Those checks ran from a single vantage point and without executing JavaScript, so client-side geo-blocks and blocks for other countries were visible only through the code.`,
    liveP3:
      'Per-country probing: the landing page, the known geo endpoints and, where the protocol has one, its own geo-check API (the call the app makes to decide what a visitor may do, such as Hyperliquid legalCheck, Aster common-check-ip or Lighter geoLocation) are requested through a residential proxy in the target country, without JavaScript. The vantage is verified first: the proxy must answer and at least half of the IP-geolocation services asked through it must see the target country; on Cloudflare-fronted hosts the `loc=` field of `/cdn-cgi/trace` is recorded too. The result is one of: served, blocked (HTTP 451, a 403 with geo wording, a redirect to a block page, or an API answering “restricted”), close-only, feature-limited, or anti-bot challenge (not testable). A served landing page only means that no edge-level block was observed; an API answering “no restriction” is the protocol’s own verdict for that country. Wallet screening is not covered by these probes. Sanctioned and high-risk jurisdictions are probed where the proxy provider has exits; elsewhere their status stays inferred from code and configuration.',
    limitsTitle: 'Limitations and data',
    limits: [
      'Production may differ from the repository: Uniswap publishes a release mirror, Raydium and QuickSwap keep stale snapshots, and several projects (PancakeSwap, Across, Spark) made their frontends private.',
      'Static sanctions lists diverge from the current SDN list: Compound III still blocks Tornado Cash addresses although OFAC delisted them in 2025. Tests use an address that is sanctioned at test time.',
      'Terms of Service rendered on the client could not always be read; those entries carry “n/a” rather than a guess.'
    ],
    source: (path: string) =>
      `Source of truth: \`${path}\` in the project repository, regenerated with \`pnpm monitor:build\`. Every row links to the code paths, documents or API responses it is based on. Corrections are welcome as pull requests.`,
    altLink: 'Permissionless alternatives by cp0x'
  }
};

export type Messages = typeof en;
export type Labels = Messages['labels'];
