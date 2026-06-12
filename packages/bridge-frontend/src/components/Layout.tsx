import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';

/**
 * TODO (wave:medium): Add wallet connect button (Freighter) to header.
 * TODO (wave:trivial): Add dark mode toggle.
 * TODO (wave:trivial): Add language selector for NGN/KES/GHS corridor users.
 */
export function Layout() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <span className="logo">✦ Lumex</span>
        <nav className="nav">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/deposit">Deposit</NavLink>
          <NavLink to="/withdraw">Withdraw</NavLink>
          <NavLink to="/settlement">Settlement</NavLink>
          <NavLink to="/copy-trading">Copy Trading</NavLink>
        </nav>
        <button className="wallet-btn">Connect Wallet</button>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
