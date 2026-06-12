import React from 'react';
import { BalanceCard } from '../components/BalanceCard';
import { DepositStatusStepper } from '../components/DepositStatusStepper';
import { ZkSettlementStatus } from '../components/ZkSettlementStatus';
import { RecentTrades } from '../components/RecentTrades';

/**
 * Main trader dashboard.
 *
 * TODO (wave:medium): Connect BalanceCard to live MT4 balance via bridge API.
 * TODO (wave:medium): Add real-time deposit status via WebSocket or polling.
 * TODO (wave:medium): Add corridor selector — show balance in local currency (NGN/KES/GHS).
 */
export function DashboardPage() {
  return (
    <div className="dashboard">
      <h1 className="page-title">Dashboard</h1>
      <div className="dashboard-grid">
        <BalanceCard />
        <DepositStatusStepper />
        <ZkSettlementStatus />
        <RecentTrades />
      </div>
    </div>
  );
}
