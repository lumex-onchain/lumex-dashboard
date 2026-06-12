import React, { useEffect, useState } from 'react';

// ──────────────────────────────────────────────────────────────────────────
// BalanceCard — shows MT4 account balance fetched from bridge API
// TODO (wave:medium): Wire to GET /api/balance?userId=... with auth token
// TODO (wave:medium): Show balance change since last trade (green/red delta)
// ──────────────────────────────────────────────────────────────────────────
export function BalanceCard() {
  const [balance, setBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: fetch from bridge-core API
    setTimeout(() => { setBalance(0); setLoading(false); }, 500);
  }, []);

  return (
    <div className="card balance-card">
      <h3>MT4 Balance</h3>
      {loading ? (
        <p className="loading">Loading...</p>
      ) : (
        <p className="balance-amount">${balance?.toFixed(2) ?? '—'}</p>
      )}
      <p className="balance-hint">Live balance from MetaTrader</p>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// DepositStatusStepper — shows real-time deposit progress
//
// Steps: Initiated → KYC Verified → Bank Confirmed → Escrow Locked → Credited
//
// TODO (wave:medium): Implement polling against GET /api/deposit/:id/status
// TODO (wave:medium): Add WebSocket listener for instant status updates
// TODO (wave:trivial): Animate step transitions
// ──────────────────────────────────────────────────────────────────────────
const DEPOSIT_STEPS = [
  'Initiated',
  'KYC Verified',
  'Bank Confirmed',
  'Escrow Locked',
  'MT4 Credited',
];

export function DepositStatusStepper({ currentStep = 0 }: { currentStep?: number }) {
  return (
    <div className="card stepper-card">
      <h3>Deposit Status</h3>
      <ol className="stepper">
        {DEPOSIT_STEPS.map((step, i) => (
          <li
            key={step}
            className={`step ${i < currentStep ? 'done' : i === currentStep ? 'active' : 'pending'}`}
          >
            <span className="step-dot">{i < currentStep ? '✓' : i + 1}</span>
            <span className="step-label">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// ZkSettlementStatus — shows recent ZK proof settlements
//
// TODO (wave:medium): Fetch settlement records from GET /api/settlements
// TODO (wave:high): Add "Verify Proof" button — calls Stellar Horizon to
//   confirm the ZK proof hash is on-chain and valid
// ──────────────────────────────────────────────────────────────────────────
export function ZkSettlementStatus() {
  return (
    <div className="card zk-card">
      <h3>ZK Settlements</h3>
      <p className="zk-hint">
        P&amp;L settlements are proven on-chain via Stellar Protocol 25 ZK proofs.
      </p>
      <table className="zk-table">
        <thead>
          <tr><th>Date</th><th>Amount</th><th>Proof</th></tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={3} className="empty-row">No settlements yet — connect wallet to view</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// RecentTrades — shows closed trades from MT4
//
// TODO (wave:medium): Fetch from GET /api/trades?userId=...&limit=10
// TODO (wave:medium): Add symbol filter and date range picker
// ──────────────────────────────────────────────────────────────────────────
export function RecentTrades() {
  return (
    <div className="card trades-card">
      <h3>Recent Trades</h3>
      <table className="trades-table">
        <thead>
          <tr>
            <th>Symbol</th><th>Type</th><th>Volume</th>
            <th>Open</th><th>Close</th><th>P&amp;L</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan={6} className="empty-row">Connect wallet to view trades</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
