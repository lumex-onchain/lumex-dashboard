<div align="center">

# `@lumex/bridge-frontend`

### The Lumex trader dashboard — React / Vite

*Deposit flow · MT4 balance · ZK settlement history · Copy trading · Freighter wallet*

---

[![Wave Issues](https://img.shields.io/badge/Wave%20Issues-4%20open-brightgreen?style=flat-square)](https://github.com/lumex-onchain/lumex/issues?q=label%3Apackage%3Afrontend+is%3Aopen)
[![Wave Points](https://img.shields.io/badge/Wave%20Points-550%20available-gold?style=flat-square)](https://github.com/lumex-onchain/lumex/issues?q=label%3Apackage%3Afrontend)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=flat-square)](https://www.typescriptlang.org/)

</div>

---

## Overview

`@lumex/bridge-frontend` is the web dashboard where traders interact with Lumex. It connects a Stellar wallet, initiates SEP-24 deposits, monitors deposit status in real time, views ZK settlement proof records, and manages copy-trading relationships.

The dashboard is built with the emerging-market trader in mind. Users in Nigeria, Kenya, Ghana, South Africa, and Brazil need a fast experience on mobile connections, local currency balance display, and a deposit flow that feels as simple as a bank transfer — not a crypto operation.

Four Wave issues are open in this package — all Medium complexity, well-scoped for contributors with React experience.

---

## Package structure

```
packages/bridge-frontend/
├── public/
│   └── index.html
├── src/
│   ├── main.tsx                       # React entry point
│   ├── App.tsx                        # Router + layout shell
│   ├── index.css                      # Global styles and CSS design tokens
│   ├── pages/
│   │   ├── DashboardPage.tsx          # Main dashboard — balance, status, trades
│   │   ├── DepositPage.tsx            # ✦ SEP-24 deposit flow + Freighter wallet
│   │   ├── WithdrawPage.tsx           # ✦ Withdrawal request form
│   │   ├── SettlementPage.tsx         # ✦ ZK proof history + on-chain verification
│   │   └── CopyTradingPage.tsx        # ✦ Signal provider leaderboard + follower UI
│   └── components/
│       ├── Layout.tsx                 # Top nav bar + route outlet
│       ├── BalanceCard.tsx            # Live MT4 balance display
│       ├── DepositStatusStepper.tsx   # 5-step deposit progress indicator
│       ├── ZkSettlementStatus.tsx     # Recent ZK settlements table
│       └── RecentTrades.tsx           # Closed trades from MT4
├── vite.config.ts                     # Dev proxy → bridge-core at :3002
└── package.json
```

---

## Running locally

```bash
# Start the full backend stack first
npm run docker:up
npm run dev:business-server
npm run dev:bridge

# Start the frontend
npm run dev:frontend
# → http://localhost:3000
```

The Vite dev server proxies all `/api/*` requests to `http://localhost:3002` (bridge-core) — no CORS configuration needed during development.

---

## Pages

### Dashboard (`/dashboard`)

The landing page after wallet connection. Built from four composable cards:

**Balance card** — fetches live MT4 account balance from `GET /api/balance`. Shows USD balance and local currency equivalent based on the user's corridor.

**Deposit status stepper** — five steps: Initiated → KYC Verified → Bank Confirmed → Escrow Locked → MT4 Credited. Updates in real time via WebSocket (Wave issue #9 in `bridge-core`) or polling fallback.

**ZK settlement status** — table of recent P&L settlements. Each row shows date, symbol, net P&L, and a ZK proof hash. A "Verify" button calls Stellar Horizon to confirm the proof is on-chain.

**Recent trades** — last 10 closed positions from MT4, showing symbol, type, volume, open/close price, and net P&L.

### Deposit (`/deposit`) — Wave issue #20

The SEP-24 interactive deposit flow. Full implementation requires:

1. **Freighter wallet connect** — `@stellar/freighter-api` `requestAccess()`, display truncated public key
2. **Asset + corridor selector** — USDC / MGUSD / EURC with flag icons (🇳🇬 🇰🇪 🇬🇭 🇿🇦 🇧🇷)
3. **SEP-38 quote display** — fetch from `GET /sep38/prices`, show rate, fees, estimated amount
4. **SEP-24 popup** — launch Anchor Platform's interactive flow at `http://localhost:8080`
5. **Progress tracking** — poll `GET /api/deposit/:id/status`, animate the stepper steps

### Withdraw (`/withdraw`) — Wave issue #21

Bank withdrawal request form:

- Amount input with real-time MT4 balance check — submit disabled if amount exceeds balance
- Bank details fields with corridor-aware labels (NUBAN for NGN, Sort Code for GHS, etc.)
- Estimated arrival time per corridor (instant for BRL/PIX, 1–2 days for wire corridors)
- Multi-sig pending badge for amounts over $10,000, showing approval count

### Settlement (`/settlement`) — Wave issue #22

ZK proof settlement history:

- Fetches all P&L settlement records from `GET /api/settlements`
- Table: date, symbol, net P&L, ZK proof hash (truncated, copyable)
- **Verify button** — calls Stellar Horizon `GET /transactions/:hash` to confirm the proof exists on-chain
- Verification badge: ✓ Verified / ⚠ Not found / ⏳ Checking
- Deep link to Stellar Expert explorer per proof hash (testnet/mainnet based on env)

### Copy Trading (`/copy-trading`)

Signal provider and follower management:

- Leaderboard sorted by return: columns for name, return %, max drawdown, follower count, monthly fee
- Follow button — opens allocation modal (percentage of balance to mirror)
- Active follower view — positions being mirrored in real time

---

## Wallet integration (Freighter)

Lumex uses [Freighter](https://www.freighter.app/) — the official Stellar browser wallet extension — for all transaction signing.

```typescript
import freighterApi from '@stellar/freighter-api';

// Check if installed
const { isConnected } = await freighterApi.isConnected();

// Request wallet access and get public key
const { publicKey } = await freighterApi.requestAccess();
// → "GXXXXX..."

// Sign a Stellar transaction XDR
const { signedTxXdr } = await freighterApi.signTransaction(xdr, {
  networkPassphrase: Networks.TESTNET,
});
```

Users who don't have Freighter installed are shown an install prompt with a link to freighter.app.

---

## Design tokens

All colours are defined as CSS custom properties in `src/index.css`. Contributors must use these tokens in all new components — no hardcoded hex values:

```css
:root {
  --navy:   #0D2B55;   /* primary brand — headers, navigation */
  --teal:   #0E6B55;   /* success, deposit flow, Anchor layer */
  --amber:  #8B5E0A;   /* bridge / middleware layer */
  --coral:  #993C1D;   /* withdrawal, errors, alerts */
  --mid:    #2C5F8A;   /* secondary headers */
  --teal-l: #C8EDE3;   /* success backgrounds, teal tints */
  --amber-l:#FAE9C0;   /* amber backgrounds */
  --blue-l: #D0E8F8;   /* info backgrounds */
  --gray-h: #E8ECF0;   /* table alternating rows */
}
```

---

## Environment

The frontend reads no environment variables directly — all API calls proxy to bridge-core at `http://localhost:3002` via the Vite dev server. In production, the proxy is replaced by an nginx or CDN configuration pointing to the deployed bridge-core service.

---

## Open Wave issues

| # | Title | Complexity | Points |
|---|---|---|---|
| [#20](https://github.com/lumex-onchain/lumex/issues/20) | Implement SEP-24 deposit flow with Freighter wallet connect | 🟡 Medium | 150 pts |
| [#21](https://github.com/lumex-onchain/lumex/issues/21) | Implement withdrawal request form | 🟡 Medium | 150 pts |
| [#22](https://github.com/lumex-onchain/lumex/issues/22) | Build ZK settlement history and proof verification UI | 🟡 Medium | 150 pts |
| [#23](https://github.com/lumex-onchain/lumex/issues/23) | Add corridor flag icons and local currency display | 🟢 Trivial | 100 pts |

**Recommended contributor profile:** React in language profile on the Drips Code Metrics scorecard; UI/UX open-source contributions; prior Stellar wallet integration (Freighter / Albedo / xBull) experience a bonus.

---

## Dependencies

| Package | Purpose |
|---|---|
| `react` + `react-dom` | UI framework |
| `react-router-dom` | Client-side routing |
| `@stellar/freighter-api` | Freighter wallet connection and transaction signing |
| `stellar-sdk` | Stellar transaction building, Horizon queries |
| `axios` | HTTP client for bridge-core API calls |
| `recharts` | Charts for P&L and balance history |
| `lucide-react` | Icon library |

---

## References

- [Freighter API documentation](https://docs.freighter.app/)
- [SEP-24 interactive deposit specification](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0024.md)
- [Stellar JavaScript SDK](https://github.com/stellar/js-stellar-sdk)
- [Stellar Expert Explorer — testnet](https://stellar.expert/explorer/testnet)
- [Stellar Horizon API](https://developers.stellar.org/api/horizon)
