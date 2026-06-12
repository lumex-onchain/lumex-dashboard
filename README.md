# lumex-dashboard

[![Wave Programme](https://img.shields.io/badge/Stellar-Wave%20Programme-blue)](https://drips.network/wave/stellar/repos)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

React/Vite frontend dashboard for the Lumex bridge.

## Overview

The Lumex dashboard provides a user interface for deposits, withdrawals, copy trading, ZK settlement status, and portfolio management via the Lumex backend API.

## Tech Stack

React 18, Vite 5, TypeScript

## Prerequisites

- Node.js 20+
- Access to a running `lumex-platform` instance (or use mock mode)

## Getting Started

```bash
git clone https://github.com/lumex-onchain/lumex-dashboard.git
cd lumex-dashboard/packages/bridge-frontend
cp .env.example .env
# Set VITE_API_BASE_URL=http://localhost:8080 for local lumex-platform
npm install
npm run dev
```

### Frontend-only development (with Docker)

```bash
docker compose -f docker-compose.dev.yml up
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | lumex-platform API base URL | `http://localhost:8080` |

## Versioning

This repository uses [semantic versioning](https://semver.org/) (MAJOR.MINOR.PATCH). Releases are tagged `vMAJOR.MINOR.PATCH`. See [CHANGELOG.md](CHANGELOG.md) for release history.

## Related Repositories

Part of the [lumex-onchain](https://github.com/lumex-onchain) organization:

- [lumex-platform](https://github.com/lumex-onchain/lumex-platform) — Backend services
- [lumex-contracts](https://github.com/lumex-onchain/lumex-contracts) — Soroban smart contracts
- [lumex-dashboard](https://github.com/lumex-onchain/lumex-dashboard) — React frontend (this repo)
- [lumex-sdk](https://github.com/lumex-onchain/lumex-sdk) — TypeScript client SDK

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Issues tagged `wave:high`, `wave:medium`, `wave:trivial`, and `good-first-issue` are part of the Stellar Wave Programme bounty system.

## License

MIT © 2026 Lumex Contributors
