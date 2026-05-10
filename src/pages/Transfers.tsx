import React, { useState, useEffect } from 'react';
import { useCareerStore, Player } from '../store/careerStore';
import { sofifaApi } from '../api/sofifa';
import { geminiApi } from '../api/gemini';
import { RatingBadge } from '../components/ui/RatingBadge';
import { Search, ShoppingCart, UserPlus, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Transfers() {
  const { budget, updateBudget, addToSquad } = useCareerStore();
  const [marketPlayers, setMarketPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(false);
  const [scouting, setScouting] = useState(false);
  const [recommendations, setRecommendations] = useState<any[]>([]);

  useEffect(() => {
    // Load some featured players for the market
    setLoading(true);
    // Standard IDs for build testing: 222492 (Hakimi), 277643 (Yamal), 239085 (Bellingham)
    const featuredIds = [222492, 277643, 239085, 231747, 202126];
    
    Promise.all(featuredIds.map(id => sofifaApi.getPlayer(id)))
      .then(players => {
        setMarketPlayers(players);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const runScout = async () => {
    setScouting(true);
    try {
      const squadSummary = 'Young team needing a top striker';
      const availableList = marketPlayers.map(p => `${p.commonName} (OVR ${p.overallRating}, €${p.price})`).join(', ');
      const res = await geminiApi.getTransferRecs(squadSummary, budget, availableList);
      setRecommendations(res.recommendations);
    } catch (error) {
      console.error(error);
    } finally {
      setScouting(false);
    }
  };

  const buyPlayer = (player: Player) => {
    if (budget >= player.price) {
      updateBudget(-player.price);
      addToSquad(player);
      alert(`${player.commonName} has joined your squad!`);
    } else {
      alert("Insufficient budget!");
    }
  };

  return (
    <div id="transfers-screen" className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-medium">Transfer Market</h1>
          <p className="text-sm text-[#8b949e]">Improve your squad with new signings</p>
        </div>
        <div className="bg-[#161b22] border border-[#30363d] px-6 py-3 rounded-xl">
          <p className="text-[10px] text-[#8b949e] font-bold uppercase mb-1">Available Budget</p>
          <p className="text-xl font-mono text-[#d4a017]">€{(budget / 1000000).toFixed(1)}M</p>
        </div>
      </div>

      {/* AI Scout Section */}
      <div className="bg-[#161b22] border border-[#3fb950]/30 rounded-xl p-6 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform">
          <Sparkles size={120} color="#3fb950" />
        </div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2 text-[#3fb950]">
            <Sparkles size={20} />
            <h2 className="font-medium">AI Scout Recommendations</h2>
          </div>
          <p className="text-sm text-[#8b949e] max-w-xl">
            Our AI scout analyzes your squad needs and the current market to suggest the best possible signings within your budget.
          </p>
          <button 
            onClick={runScout}
            disabled={scouting}
            className="bg-[#3fb950] text-[#0d1117] px-6 py-2 rounded-lg text-xs font-bold uppercase hover:brightness-110 disabled:opacity-50 transition-all"
          >
            {scouting ? 'Analyzing Market...' : 'Run AI Scouting Report'}
          </button>

          <AnimatePresence>
            {recommendations.length > 0 && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#30363d]"
              >
                {recommendations.map((rec, i) => (
                  <div key={i} className="bg-[#0d1117]/50 p-4 rounded-lg border border-[#3fb950]/20 space-y-2">
                    <p className="font-bold text-sm text-[#e6edf3]">{rec.name}</p>
                    <p className="text-[10px] text-[#8b949e] italic leading-relaxed">{rec.reason}</p>
                    <p className="text-xs font-mono text-[#3fb950]">Est. Fee: €{(rec.estFee / 1000000).toFixed(1)}M</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Market Browser */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {loading ? (
          [1,2,3].map(i => <div key={i} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 h-64 animate-pulse" />)
        ) : (
          marketPlayers.map(player => (
            <div key={player.id} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 space-y-4 hover:border-[#3fb950]/30 transition-all group">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <RatingBadge value={player.overallRating} />
                  <div>
                    <h3 className="font-medium group-hover:text-[#3fb950] transition-colors">{player.commonName}</h3>
                    <div className="flex gap-2 mt-1">
                      <span className="text-[8px] font-bold text-[#8b949e] border border-[#30363d] px-1 rounded uppercase">{player.position1}</span>
                      <span className="text-[8px] font-bold text-[#3fb950] uppercase">POT {player.potential}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-mono text-[#e6edf3]">€{(player.price / 1000000).toFixed(1)}M</p>
                  <p className="text-[8px] text-[#8b949e] uppercase">Value</p>
                </div>
              </div>

              <div className="grid grid-cols-6 gap-2 text-center border-y border-[#30363d] py-3">
                {['PAC', 'SHO', 'PAS', 'DRI', 'DEF', 'PHY'].map((stat) => (
                  <div key={stat}>
                    <p className="text-[8px] text-[#8b949e] mb-0.5">{stat}</p>
                    <p className="text-xs font-mono font-bold">{(player as any)[stat.toLowerCase()]}</p>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => buyPlayer(player)}
                className="w-full bg-[#21262d] text-[#e6edf3] border border-[#30363d] py-3 rounded-xl text-xs font-bold uppercase hover:bg-[#3fb950] hover:text-[#0d1117] hover:border-transparent transition-all flex items-center justify-center gap-2"
              >
                <UserPlus size={16} /> Negotiate Transfer
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
