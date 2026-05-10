import React, { useState } from 'react';
import { useCareerStore } from '../store/careerStore';
import { geminiApi, MatchResult } from '../api/gemini';
import { RatingBadge } from '../components/ui/RatingBadge';
import { Users, Play, Clock, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function MatchEngine() {
  const { clubName, squad } = useCareerStore();
  const [opponent, setOpponent] = useState({ name: 'Real Madrid', ovr: 88, atk: 90, mid: 88, def: 86 });
  const [tactic, setTactic] = useState('Balanced');
  const [result, setResult] = useState<MatchResult | null>(null);
  const [simulating, setSimulating] = useState(false);

  const simulateMatch = async () => {
    setSimulating(true);
    setResult(null);

    // Get top 5 players for the prompt
    const top5 = [...squad]
      .sort((a, b) => b.overallRating - a.overallRating)
      .slice(0, 5)
      .map(p => `${p.commonName} (${p.position1}, ${p.overallRating})`)
      .join(', ');

    try {
      const matchData = await geminiApi.simulateMatch({
        myClub: clubName || 'My Club',
        myFormation: '4-3-3',
        myOVR: 86,
        myATK: 89,
        myMID: 84,
        myDEF: 85,
        top5players: top5 || 'N/A',
        selectedTactic: tactic,
        opponent: opponent.name,
        oppOVR: opponent.ovr,
        oppATK: opponent.atk,
        oppMID: opponent.mid,
        oppDEF: opponent.def
      });
      setResult(matchData);
    } catch (error) {
      console.error(error);
    } finally {
      setSimulating(false);
    }
  };

  return (
    <div id="match-engine-screen" className="max-w-4xl mx-auto space-y-8">
      {/* Match Setup */}
      {!result && !simulating && (
        <div id="match-setup" className="bg-[#161b22] border border-[#30363d] rounded-xl p-8 text-center space-y-8">
          <h2 className="text-2xl font-medium">Match Day Setup</h2>
          
          <div className="flex items-center justify-center gap-12">
            <div className="text-center">
              <div className="w-24 h-24 bg-[#21262d] rounded-full mx-auto flex items-center justify-center border border-[#30363d] text-3xl font-bold text-[#3fb950]">
                {clubName?.[0] || 'H'}
              </div>
              <p className="mt-4 font-medium">{clubName || 'My Club'}</p>
              <RatingBadge value={86} className="mx-auto mt-2" />
            </div>

            <div className="text-[#8b949e] font-mono text-xl italic font-bold">VS</div>

            <div className="text-center">
              <div className="w-24 h-24 bg-[#21262d] rounded-full mx-auto flex items-center justify-center border border-[#30363d] text-3xl font-bold text-[#d4a017]">
                R
              </div>
              <p className="mt-4 font-medium">Real Madrid</p>
              <RatingBadge value={88} className="mx-auto mt-2" />
            </div>
          </div>

          <div className="max-w-xs mx-auto space-y-4">
            <div className="text-left">
              <label className="text-[10px] font-bold text-[#8b949e] uppercase mb-1 block">Tactic</label>
              <select 
                value={tactic}
                onChange={(e) => setTactic(e.target.value)}
                className="w-full bg-[#0d1117] border border-[#30363d] rounded-lg px-4 py-2 text-sm focus:border-[#3fb950] outline-none"
              >
                <option>Balanced</option>
                <option>Defensive</option>
                <option>Attacking</option>
                <option>High Press</option>
                <option>Counter Attack</option>
              </select>
            </div>
            
            <button 
              onClick={simulateMatch}
              className="w-full bg-[#3fb950] text-[#0d1117] py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:brightness-110 transition-all"
            >
              <Play fill="currentColor" size={20} /> Simulate Match
            </button>
          </div>
        </div>
      )}

      {/* Simulating State */}
      {simulating && (
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-12 text-center space-y-6">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="w-16 h-16 border-4 border-[#3fb950] border-t-transparent rounded-full mx-auto"
          />
          <p className="text-lg animate-pulse font-medium">Simulating match events...</p>
          <div className="max-w-md mx-auto h-2 bg-[#21262d] rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 3 }}
              className="h-full bg-[#3fb950]"
            />
          </div>
        </div>
      )}

      {/* Result Display */}
      {result && (
        <div id="match-result" className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-12 text-center">
            <div className="flex justify-center items-center gap-12 mb-8">
              <span className="text-sm font-bold text-[#8b949e] uppercase">{clubName}</span>
              <div className="flex items-center gap-4">
                <span className="text-6xl font-display font-bold">{result.home_goals}</span>
                <span className="text-2xl text-[#8b949e] font-mono">-</span>
                <span className="text-6xl font-display font-bold">{result.away_goals}</span>
              </div>
              <span className="text-sm font-bold text-[#8b949e] uppercase">{opponent.name}</span>
            </div>
            <p className="text-[#8b949e] italic max-w-lg mx-auto leading-relaxed">{result.match_report}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Timeline */}
            <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-[#8b949e] text-xs font-bold uppercase mb-6 flex items-center gap-2">
                <Clock size={16} /> Match Timeline
              </h3>
              <div className="space-y-4">
                {result.events.sort((a, b) => a.minute - b.minute).map((event, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <span className="font-mono text-xs text-[#8b949e] w-8">{event.minute}'</span>
                    <div className="flex-1 text-sm">
                      <span className="font-medium text-[#e6edf3]">{event.player}</span>
                      <span className="text-[10px] text-[#8b949e] ml-2 uppercase opacity-60">({event.type}, {event.team})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 space-y-6">
              <h3 className="text-[#8b949e] text-xs font-bold uppercase mb-6 flex items-center gap-2">
                <Users size={16} /> Match Stats
              </h3>
              <StatComparison label="Possession %" home={result.possession.home} away={result.possession.away} />
              <StatComparison label="Total Shots" home={result.shots.home} away={result.shots.away} />
              <StatComparison label="Shots on Target" home={result.shots_on_target.home} away={result.shots_on_target.away} />
              
              <button 
                onClick={() => setResult(null)}
                className="w-full bg-[#21262d] border border-[#30363d] text-[#e6edf3] py-3 rounded-xl text-xs font-bold uppercase hover:bg-[#30363d] transition-all mt-4"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatComparison({ label, home, away }: { label: string, home: number, away: number }) {
  const total = home + away;
  const homePercent = (home / total) * 100;
  
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[10px] font-bold text-[#8b949e] uppercase">
        <span>{home}</span>
        <span>{label}</span>
        <span>{away}</span>
      </div>
      <div className="h-1.5 bg-[#0d1117] rounded-full flex overflow-hidden">
        <div style={{ width: `${homePercent}%` }} className="h-full bg-[#3fb950]" />
        <div className="flex-1 h-full bg-[#388bfd]" />
      </div>
    </div>
  );
}
