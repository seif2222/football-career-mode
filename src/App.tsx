/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import PlayerProfile from './pages/PlayerProfile';
import MatchEngine from './pages/MatchEngine';
import Transfers from './pages/Transfers';
import { LayoutDashboard, Users, UserSearch, Trophy, ArrowLeftRight, Swords } from 'lucide-react';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0d1117] text-[#e6edf3] font-sans selection:bg-[#3fb950]/30">
        {/* Sidebar Nav */}
        <nav id="sidebar" className="fixed left-0 top-0 h-full w-64 bg-[#161b22] border-r border-[#30363d] py-8 flex flex-col z-50">
          <div className="px-6 mb-12">
            <h1 className="text-xl font-bold tracking-tighter text-[#3fb950]">ELITE SCOUT</h1>
            <p className="text-[10px] text-[#8b949e] uppercase tracking-widest mt-1">Football Career Mode</p>
          </div>

          <div className="flex-1 space-y-1">
            <NavLink to="/dashboard" icon={<LayoutDashboard size={20} />} label="Dashboard" />
            <NavLink to="/teams" icon={<Users size={20} />} label="Teams" />
            <NavLink to="/players" icon={<UserSearch size={20} />} label="Players" />
            <NavLink to="/leagues" icon={<Trophy size={20} />} label="Leagues" />
            <NavLink to="/transfers" icon={<ArrowLeftRight size={20} />} label="Transfers" />
            <NavLink to="/match" icon={<Swords size={20} />} label="Match Day" />
          </div>

          <div className="px-6 mt-auto">
            <button className="w-full bg-[#d4a017] text-[#0d1117] py-3 rounded-xl font-medium text-xs hover:brightness-110 transition-all">
              Advanced Analytics
            </button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="ml-64 p-8 min-h-screen">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/player/:id" element={<PlayerProfile />} />
            <Route path="/match" element={<MatchEngine />} />
            <Route path="/transfers" element={<Transfers />} />
            <Route path="/" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function NavLink({ to, icon, label }: { to: string, icon: React.ReactNode, label: string }) {
  return (
    <Link 
      to={to} 
      className="flex items-center gap-4 px-6 py-3 text-[#8b949e] hover:text-[#e6edf3] hover:bg-[#21262d] transition-all group"
    >
      <span className="group-hover:text-[#3fb950] transition-colors">{icon}</span>
      <span className="text-xs font-medium uppercase tracking-wider">{label}</span>
    </Link>
  );
}
