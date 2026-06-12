import React from 'react';

/**
 * Deposit page — SEP-24 interactive deposit flow.
 *
 * TODO (wave:medium): Implement full deposit flow:
 *   1. Connect Freighter wallet
 *   2. Select asset (USDC / MGUSD / EURC) and corridor
 *   3. Fetch SEP-38 quote, display rate and fees
 *   4. Launch SEP-24 interactive popup (Anchor Platform hosted UI)
 *   5. Poll deposit status — show stepper (Initiated → KYC → Bank → Escrow → Credited)
 *
 * TODO (wave:trivial): Add corridor flag icons (NGN 🇳🇬, KES 🇰🇪, GHS 🇬🇭, ZAR 🇿🇦, BRL 🇧🇷).
 */
export function DepositPage() {
  return (
    <div className="page">
      <h1 className="page-title">Deposit</h1>
      <p className="placeholder">Deposit flow — implementation pending. See TODO comments.</p>
    </div>
  );
}

/**
 * Withdrawal page — request fiat withdrawal to bank.
 *
 * TODO (wave:medium): Implement withdrawal request form:
 *   - Amount input with MT4 balance check
 *   - Bank details form (account, routing, country)
 *   - Multi-sig status indicator for large withdrawals
 *   - Estimated arrival time by corridor
 */
export function WithdrawPage() {
  return (
    <div className="page">
      <h1 className="page-title">Withdraw</h1>
      <p className="placeholder">Withdrawal flow — implementation pending.</p>
    </div>
  );
}

/**
 * Settlement page — ZK proof settlement history.
 *
 * TODO (wave:medium): Display P&L settlement records with ZK proof hash links to Stellar Explorer.
 * TODO (wave:high): Add ZK proof verification UI — user can verify their own settlement proof.
 */
export function SettlementPage() {
  return (
    <div className="page">
      <h1 className="page-title">Settlement</h1>
      <p className="placeholder">ZK settlement history — implementation pending.</p>
    </div>
  );
}

/**
 * Copy trading page — signal provider and follower management.
 *
 * TODO (wave:medium): Implement copy trading dashboard:
 *   - Signal provider leaderboard (performance, drawdown, followers)
 *   - Follow/unfollow with allocation percentage
 *   - Real-time trade copy status feed
 */
export function CopyTradingPage() {
  return (
    <div className="page">
      <h1 className="page-title">Copy Trading</h1>
      <p className="placeholder">Copy trading — implementation pending.</p>
    </div>
  );
}
