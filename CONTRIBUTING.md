# Contributing to lumex-dashboard

Thanks for contributing to Lumex! This guide covers the React/Vite frontend.

## Wave Programme

Issues labeled `wave:high`, `wave:medium`, `wave:trivial`, and `good-first-issue` are eligible for Stellar Wave Programme bounties. Find them on the [issues page](https://github.com/lumex-onchain/lumex-dashboard/issues).

## Development Setup

1. Clone the repo: `git clone https://github.com/lumex-onchain/lumex-dashboard.git`
2. `cd lumex-dashboard/packages/bridge-frontend`
3. `npm install`
4. Copy `.env.example` to `.env` and set `VITE_API_BASE_URL`
5. `npm run dev`

## Pull Request Workflow

1. Fork the repository
2. Create a branch: `git checkout -b feat/your-feature`
3. Make changes
4. Run `npm run type-check && npm run build`
5. Push and open a PR against `main`

## Code Style

- TypeScript strict mode
- React functional components with hooks
- Tailwind CSS for styling

## Questions

Open a discussion or issue on GitHub.
