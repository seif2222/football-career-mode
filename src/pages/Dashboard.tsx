import React, { useState, useEffect } from 'react';
import { useCareerStore } from '../store/careerStore';
import { sofifaApi } from '../api/sofifa';
import { RatingBadge } from '../components/ui/RatingBadge';
import { Search, TrendingUp, Trophy, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();
  const { budget, clubName, currentClubId, squad } = useCareerStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [topScorers, setTopScorers] = useState<any[]>([]);
  const [leagueTable, setLeagueTable] = useState<any[]>([]);

  // Mock initial data for testing
  useEffect(() => {
    // In a real app, this would fetch from SoFIFA using the currentClubId's league
    setLeagueTable([
      { pos: 1, club: 'Manchester City', p: 32, pts: 78, form: ['W', 'W', 'W', 'W', 'W'] },
      { pos: 2, club: 'Liverpool', p: 32, pts: 75, form: ['W', 'D', 'W', 'W', 'W'] },
      { pos: 3, club: 'Arsenal', p: 31, pts: 74, form: ['W', 'W', 'L', 'W', 'W'] },
      { pos: 4, club: 'Aston Villa', p: 32, pts: 60, form: ['D', 'L', 'W', 'D', 'W'] },
      { pos: 5, club: 'Tottenham', p: 31, pts: 60, form: ['L', 'W', 'W', 'W', 'D'] },
    ]);

    setTopScorers([
      { name: 'Erling Haaland', club: 'Man City', goals: 28 },
      { name: 'Mohamed Salah', club: 'Liverpool', goals: 22 },
      { name: 'Ollie Watkins', club: 'Aston Villa', goals: 18 },
    ]);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery) return;
    
    // SoFIFA search would be here, for now let's use a mock or a quick check
    // Actually, searching players by name on SoFIFA is usually /search?q=...
    // I'll just redirect to the profile if it's an ID for now
    navigate(`/player/${searchQuery}`);
  };

  return (
    <div id="dashboard-screen" className="space-y-8">
      {/* Search Bar */}
      <div id="search-section" className="bg-[#161b22] border border-[#30363d] rounded-xl p-4 flex flex-col md:flex-row gap-4 items-center">
        <form onSubmit={handleSearch} className="relative flex-1 w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b949e] w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search players by ID (e.g. 239085 for Bellingham)..."
            className="w-full bg-[#0d1117] border border-[#30363d] rounded-full py-3 pl-12 pr-4 text-sm focus:border-[#3fb950] outline-none transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
        <div className="flex gap-2">
          {['League', 'Position', 'Rating'].map(filter => (
            <button key={filter} className="bg-[#21262d] text-[#8b949e] px-4 py-2 rounded-full border border-[#30363d] text-[10px] font-bold uppercase hover:text-[#e6edf3] transition-all">
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {/* My Club Card */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 flex flex-col gap-6 relative overflow-hidden group">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-[#3fb950]/5 blur-3xl group-hover:bg-[#3fb950]/10 transition-all"></div>
          <div className="flex justify-between items-start z-10">
            <div>
              <p className="text-[10px] font-bold text-[#8b949e] uppercase mb-1">ACTIVE PROJECT</p>
              <h2 className="text-xl font-medium text-[#3fb950]">{clubName || 'No Club Selected'}</h2>
            </div>
            <div className="bg-[#0d1117]/50 border border-[#30363d] px-4 py-2 rounded-xl text-center">
              <span className="block text-3xl font-bold leading-none">88</span>
              <span className="text-[8px] uppercase font-bold text-[#8b949e] tracking-tighter">OVR Rating</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#0d1117]/50 p-4 rounded-lg">
              <p className="text-[8px] text-[#8b949e] uppercase mb-1">Transfer Budget</p>
              <p className="text-lg font-mono text-[#d4a017]">€{(budget / 1000000).toFixed(1)}M</p>
            </div>
            <div className="bg-[#0d1117]/50 p-4 rounded-lg">
              <p className="text-[8px] text-[#8b949e] uppercase mb-1">Next Match</p>
              <p className="text-sm font-medium">vs Real Madrid</p>
              <p className="text-[8px] text-[#8b949e]">UCL Semi-Final</p>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-[10px] font-bold uppercase text-[#8b949e]">Recent Form</span>
              <div className="flex gap-1.5">
                {[1,1,0,1,2].map((f, i) => (
                  <span key={i} className={`w-2.5 h-2.5 rounded-full ${f === 1 ? 'bg-[#3fb950]' : f === 0 ? 'bg-[#8b949e]' : 'bg-[#d4a017]'}`} />
                ))}
              </div>
            </div>
            <div className="w-full bg-[#21262d] rounded-full h-1 overflow-hidden">
              <div className="bg-[#3fb950] w-[82%] h-full"></div>
            </div>
          </div>
        </div>

        {/* League Table Widget */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-medium">League Table</h2>
            <span className="text-[10px] font-bold text-[#8b949e]">MD 32 / 38</span>
          </div>
          <div className="space-y-1">
            <div className="grid grid-cols-12 px-2 text-[8px] font-bold text-[#8b949e] uppercase tracking-widest pb-1 border-b border-[#30363d]">
              <div className="col-span-1">#</div>
              <div className="col-span-6">Club</div>
              <div className="col-span-2 text-center">P</div>
              <div className="col-span-3 text-right">Pts</div>
            </div>
            {leagueTable.map((row) => (
              <div key={row.pos} className={`grid grid-cols-12 px-2 py-2 items-center rounded-lg hover:bg-[#21262d] transition-all ${row.club === 'Manchester City' ? 'bg-[#3fb950]/10 border-l-2 border-[#3fb950]' : ''}`}>
                <div className={`col-span-1 font-mono text-xs ${row.club === 'Manchester City' ? 'text-[#3fb950]' : 'text-[#8b949e]'}`}>{row.pos}</div>
                <div className="col-span-6 text-xs font-medium flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${row.pos === 1 ? 'bg-[#d4a017]' : 'bg-[#21262d]'}`} />
                  {row.club}
                </div>
                <div className="col-span-2 text-center font-mono text-xs">{row.p}</div>
                <div className="col-span-3 text-right font-mono text-xs font-bold">{row.pts}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Scorers Widget */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 flex flex-col gap-4">
          <h2 className="text-lg font-medium">Elite Stats: G/A</h2>
          <div className="space-y-4">
            {topScorers.map((player, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-lg bg-[#21262d] flex items-center justify-center text-[#3fb950] font-bold border border-[#30363d]">
                    {player.name[0]}
                  </div>
                  <span className="absolute -top-1.5 -left-1.5 bg-[#3fb950] text-[#0d1117] text-[8px] font-bold px-1.5 rounded">{i+1}</span>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold truncate">{player.name}</p>
                  <p className="text-[10px] text-[#8b949e] uppercase tracking-tighter">{player.club}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-mono text-[#3fb950] leading-none">{player.goals}</p>
                  <p className="text-[10px] text-[#8b949e] font-bold">GOALS</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transfer Feed */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-medium">Global Transfer Feed</h2>
          <div className="flex gap-4">
            <span className="flex items-center gap-2 text-[10px] text-[#3fb950] font-bold uppercase"><span className="w-2 h-2 rounded-full bg-[#3fb950]" /> Inflow</span>
            <span className="flex items-center gap-2 text-[10px] text-[#8b949e] font-bold uppercase"><span className="w-2 h-2 rounded-full bg-[#30363d]" /> Outflow</span>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            { name: 'Victor Osimhen', from: 'Napoli', to: 'PSG', fee: '110.0M', date: '22 MAR' },
            { name: 'Bernardo Silva', from: 'Man City', to: 'Barcelona', fee: '58.0M', date: '21 MAR' },
             { name: 'Leny Yoro', from: 'Lille', to: 'Real Madrid', fee: '45.0M', date: '20 MAR' },
            { name: 'Amadou Onana', from: 'Everton', to: 'Bayern', fee: '60.0M', date: '19 MAR' },
          ].map((t, i) => (
            <div key={i} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4 border-l-4 border-l-[#3fb950] relative overflow-hidden group">
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-[#3fb950] uppercase">COMPLETED</span>
                <span className="text-[8px] font-mono text-[#8b949e]">{t.date}</span>
              </div>
              <p className="text-sm font-bold mb-1">{t.name}</p>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex flex-col">
                  <span className="text-[8px] text-[#8b949e] uppercase">From</span>
                  <span className="text-[10px] font-bold">{t.from}</span>
                </div>
                <ArrowRight className="text-[#3fb950] w-4 h-4" />
                <div className="flex flex-col">
                  <span className="text-[8px] text-[#8b949e] uppercase">To</span>
                  <span className="text-[10px] font-bold">{t.to}</span>
                </div>
              </div>
              <div className="bg-[#0d1117]/50 p-2 rounded flex justify-between items-center">
                <span className="text-[8px] text-[#8b949e] font-bold uppercase">Fee</span>
                <span className="text-sm font-mono text-[#3fb950]">€{t.fee}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
