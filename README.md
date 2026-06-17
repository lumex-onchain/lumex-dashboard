# lumex-dashboard

**Trader-facing web application for the Lumex bridge**

A React/Vite single-page application giving traders a single interface for wallet connection, KYC onboarding, corridor selection, deposit initiation, live MT4 balance tracking, ZK settlement status, copy trading, and withdrawal management.

[Features](#features) · [Pages & Components](#pages--components) · [Setup](#getting-started) · [Design System](#design-system) · [Contributing](#contributing--wave-programme) · [Wave Issues](https://github.com/lumex-onchain/lumex-dashboard/issues?q=is%3Aopen+label%3Awave%3Ahigh%2Cwave%3Amedium%2Cwave%3Atrivial)





---

## What Traders See

The dashboard guides a trader through a complete cycle:

**Onboarding → Deposit → Trade → Withdraw**

1. **Connect wallet** — Freighter browser extension, WalletConnect, or Albedo
2. **KYC onboarding** — Onfido/Sumsub identity flow; real-time KYC tier display (Tier 1 → Tier 2 → Tier 3)
3. **Select corridor** — Choose from NGN, KES, GHS, ZAR, BRL; see live FX quote from SEP-38
4. **Deposit** — SEP-24 interactive deposit flow embedded in an iframe; real-time step tracker shows: `Awaiting Bank → Escrow Locked → MT4 Credited → Complete`
5. **Trade** — MT4 balance and open positions synced live via WebSocket; leverage and position limits shown per KYC tier
6. **Withdraw** — P&L breakdown, net withdrawal amount, multi-sig status for high-value transfers
7. **Copy trading** — Browse and subscribe to signal providers; see historical performance and current drawdown

---

## Features

| Feature | Description |
|---|---|
| **Multi-wallet support** | Freighter, WalletConnect, Albedo via `@stellar/wallet-sdk` |
| **SEP-24 deposit flow** | Anchor Platform iframe embedded in a stepper UI with real-time status polling |
| **Live FX quotes** | SEP-38 `GET /prices` and `POST /quote` wired to a rate display with locked-quote countdown |
| **KYC tier display** | Current tier, upgrade CTA, per-tier limits table pulled from risk contract |
| **Escrow status** | Live Soroban escrow state (Locked / Released / Refunded) with ledger sequence tracking |
| **ZK settlement badge** | Proof hash and verification link for each settled P&L record |
| **MT4 balance widget** | Real-time balance, equity, margin, free margin via MetaApi WebSocket |
| **Positions table** | Open positions with unrealised P&L, symbol, volume, SL/TP |
| **Copy trading** | Signal provider browsing, subscription management, trade copy history |
| **Withdrawal flow** | Net P&L → withdrawal amount → multi-sig status (for $10k+) → SEP-6 anchor status |
| **Corridor selector** | Country/currency selector with regulatory notes and fee schedule |
| **Responsive design** | Mobile-first; full functionality on 375px viewport and up |
| **Dark mode** | System-preference aware; persistent toggle |

---

## Pages & Components

```
packages/bridge-frontend/src/
├── pages/
│   ├── LandingPage.tsx          ← Marketing + wallet connect CTA
│   ├── OnboardingPage.tsx       ← KYC flow (Onfido/Sumsub embed)
│   ├── DashboardPage.tsx        ← Main authenticated view
│   ├── DepositPage.tsx          ← Corridor selector + SEP-24 iframe stepper
│   ├── WithdrawPage.tsx         ← P&L breakdown + withdrawal form
│   ├── CopyTradingPage.tsx      ← Signal provider directory + subscriptions
│   └── SettingsPage.tsx         ← Account, KYC tier, notification preferences
│
├── components/
│   ├── WalletConnect/           ← Multi-wallet modal (Freighter, WalletConnect, Albedo)
│   ├── DepositStepper/          ← Step indicator: Bank → Escrow → MT4 → Complete
│   ├── EscrowStatusBadge/       ← Live Soroban escrow state chip
│   ├── ZkSettlementBadge/       ← Proof hash display + Stellar Expert link
│   ├── Mt4BalanceWidget/        ← Real-time balance/equity/margin card
│   ├── PositionsTable/          ← Open positions with live P&L
│   ├── FxQuoteCard/             ← SEP-38 live rate + locked quote countdown
│   ├── CorridorSelector/        ← Country-flagged currency picker with fees
│   ├── KycTierCard/             ← Current tier + limits + upgrade CTA
│   ├── CopyTradingCard/         ← Signal provider summary card
│   ├── WithdrawalForm/          ← Amount input + net-of-fees breakdown
│   ├── MultisigStatusBadge/     ← Approval count (e.g. "2 / 3") for large withdrawals
│   └── NavBar/                  ← Responsive top nav with wallet address + tier chip
│
├── hooks/
│   ├── useWallet.ts             ← Wallet connection state + Stellar address
│   ├── useDeposit.ts            ← Deposit status polling + step transitions
│   ├── useMt4Balance.ts         ← MetaApi WebSocket real-time balance
│   ├── useEscrowStatus.ts       ← Soroban escrow polling via Horizon
│   ├── useFxQuote.ts            ← SEP-38 quote fetch + countdown timer
│   └── useCopyTrading.ts        ← Signal provider list + subscription management
│
├── lib/
│   ├── lumexClient.ts           ← @lumex/sdk instance (configured from env)
│   ├── stellarClient.ts         ← Stellar SDK helpers (Horizon, Soroban RPC)
│   └── queryClient.ts           ← TanStack Query client configuration
│
└── styles/
    ├── globals.css              ← CSS custom properties + Tailwind base
    └── components/              ← Component-scoped CSS modules
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 (functional components, hooks) |
| Build tool | Vite 5 |
| Language | TypeScript 5.3 (strict mode) |
| Styling | Tailwind CSS 3 + CSS custom properties |
| State management | TanStack Query v5 (server state) + React Context (wallet/auth) |
| Stellar integration | `@stellar/stellar-sdk`, `@stellar/wallet-sdk` |
| Backend API | `@lumex/sdk` (generated from lumex-platform OpenAPI spec) |
| HTTP client | Axios (inside `@lumex/sdk`) |
| WebSocket | Native WebSocket (MT4 balance feed) |
| Routing | React Router v6 |
| Testing | Vitest + React Testing Library |
| Linting | ESLint (Airbnb config) + Prettier |

---

## Design System

The dashboard uses a dark-first design with a consistent set of CSS custom properties:

```css
/* Brand palette */
--color-brand-primary:   #4f46e5;   /* Indigo — primary actions, active states */
--color-brand-accent:    #22c55e;   /* Green — success, credited, complete */
--color-brand-warning:   #f59e0b;   /* Amber — pending, escrow locked */
--color-brand-danger:    #ef4444;   /* Red — errors, refunded, liquidation */
--color-brand-surface:   #0f172a;   /* Near-black — card backgrounds */
--color-brand-border:    #1e293b;   /* Subtle borders */
--color-brand-muted:     #64748b;   /* Secondary text */
```

**Typography:** `Inter` (sans-serif) for UI; `JetBrains Mono` for addresses, hashes, and amounts. Font sizes follow a modular scale anchored at `1rem` / 16px.

**Component conventions:**
- Cards have `rounded-2xl bg-brand-surface border border-brand-border` with `p-6`
- Status badges are color-coded: green (complete/released), amber (pending/locked), red (error/refunded), blue (info)
- Numerical amounts always rendered in monospace with explicit currency labels
- Loading states use skeleton shimmer (no spinner) for balance/position data
- Error states surface a contextual message with a retry action — never silent failures

---

## Prerequisites

- **Node.js 20+** — `node --version` ≥ `v20.x.x`
- **GitHub personal access token** — to install `@lumex/sdk` and `@lumex/shared` from GitHub Packages; generate with `read:packages` scope at **GitHub → Settings → Developer settings → Personal access tokens (classic)**
- **A running `lumex-platform` instance** — or use the public testnet deployment (see env config)

---

## Getting Started

### 1. Clone and configure authentication

```bash
git clone https://github.com/lumex-onchain/lumex-dashboard.git
cd lumex-dashboard
```

Create `.npmrc` in the repo root:

```
@lumex:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

### 2. Configure environment

```bash
cd packages/bridge-frontend
cp .env.example .env
```

Edit `.env`:

```env
# lumex-platform API base URL
VITE_API_BASE_URL=http://localhost:8080

# Stellar network (testnet | mainnet)
VITE_STELLAR_NETWORK=testnet

# Soroban RPC endpoint
VITE_SOROBAN_RPC_URL=https://soroban-testnet.stellar.org

# Deployed contract IDs (from lumex-contracts deployment)
VITE_ESCROW_CONTRACT_ID=C...
VITE_DUAL_LEDGER_CONTRACT_ID=C...
VITE_RISK_CONTRACT_ID=C...
VITE_MULTISIG_CONTRACT_ID=C...

# Stellar Horizon endpoint
VITE_HORIZON_URL=https://horizon-testnet.stellar.org

# Anchor Platform SEP endpoint (for SEP-24 iframe)
VITE_ANCHOR_DOMAIN=https://testanchor.stellar.org
```

### 3. Install dependencies and start dev server

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### 4. Run tests

```bash
npm test                  # Vitest unit tests
npm run test:ui           # Vitest browser UI
npm run type-check        # TypeScript strict check
npm run lint              # ESLint
```

---

## Deposit Flow — Detailed

The deposit stepper in `DepositPage.tsx` drives through five states:

```
IDLE → AWAITING_BANK → ESCROW_LOCKED → MT4_CREDITED → COMPLETE
                                     ↓
                                  REFUNDED  (on error)
```

Each transition:
1. **`IDLE → AWAITING_BANK`** — User submits deposit amount; `POST /deposit` called via `@lumex/sdk`; SEP-24 interactive iframe rendered; status polling starts every 5 seconds
2. **`AWAITING_BANK → ESCROW_LOCKED`** — Bridge receives Anchor Platform callback; `useDeposit` hook sees status change via polling; `EscrowStatusBadge` updates to amber "Locked"
3. **`ESCROW_LOCKED → MT4_CREDITED`** — Bridge credits MT4 account; status polling returns `MT4_CREDITED`; `Mt4BalanceWidget` refreshes; user notified they can trade
4. **`MT4_CREDITED → COMPLETE`** — Anchor confirms final settlement; escrow released on-chain; badge turns green "Complete"
5. **`→ REFUNDED`** — Any step failure triggers refund; user receives Stellar transaction hash for escrow refund

---

## Wallet Connection

Three wallet adapters are supported:

| Wallet | Connection method | Platform |
|---|---|---|
| **Freighter** | Browser extension injection (`window.freighter`) | Desktop browser |
| **WalletConnect** | QR code / mobile deep link | Mobile wallets |
| **Albedo** | Popup iframe signer | Web-based |

The `useWallet` hook abstracts all three. Components only interact with `{ address, signTransaction, disconnect }` — wallet-specific logic stays in the hook.

---

## Contributing & Wave Programme

This repository participates in the [Stellar Wave Programme](https://drips.network/wave/stellar/repos). Frontend contributions — from design polish to full feature implementations — earn bounties on every Wave cycle.

### High-impact open work

| Label | Area | Example |
|---|---|---|
| `good-first-issue` | Component polish | Add loading skeleton to `Mt4BalanceWidget` |
| `wave:trivial` | Bug fix / minor feature | Fix FX quote countdown timer reset on corridor change |
| `wave:medium` | Component implementation | Implement `PositionsTable` with live P&L column |
| `wave:high` | Full feature | Full `CopyTradingPage` — provider grid, subscribe modal, trade history |

### Development workflow

```bash
git checkout -b feat/positions-table

# Dev server
npm run dev

# Test before pushing
npm run type-check && npm test && npm run lint

# Open PR
# Reference: "Closes #123"
```

### Component conventions

New components must:
- Be written in TypeScript with explicit prop types (no `any`)
- Include a `*.test.tsx` file using React Testing Library
- Use CSS custom properties for all colors — no hardcoded hex values in component files
- Be accessible: keyboard navigable, ARIA labels on icon-only buttons, sufficient contrast ratio
- Handle loading, error, and empty states explicitly — no silent blank renders

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide including storybook conventions and accessibility checklist.

---

## Repository Connections

Part of the [lumex-onchain](https://github.com/lumex-onchain) organization:

| Repository | Relationship |
|---|---|
| [lumex-platform](https://github.com/lumex-onchain/lumex-platform) | This app calls the platform REST API and WebSocket feeds |
| [lumex-sdk](https://github.com/lumex-onchain/lumex-sdk) | `@lumex/sdk` is imported as the API client (`lib/lumexClient.ts`) |
| [lumex-contracts](https://github.com/lumex-onchain/lumex-contracts) | Escrow and dual-ledger contract state is read directly via Soroban RPC |

---

## Versioning

This repository uses [semantic versioning](https://semver.org/). Releases are tagged `vMAJOR.MINOR.PATCH`. See [CHANGELOG.md](CHANGELOG.md) for the full release history.

---

## License

MIT © 2026 Lumex Contributors
