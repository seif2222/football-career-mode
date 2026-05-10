import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { sofifaApi } from '../api/sofifa';
import { RatingBadge } from '../components/ui/RatingBadge';
import { StatBar } from '../components/ui/StatBar';
import { Player } from '../store/careerStore';
import { ArrowUp, ArrowDown, Map as PitchIcon } from 'lucide-react';
import { motion } from 'motion/react';

export default function PlayerProfile() {
  const { id } = useParams<{ id: string }>();
  const [player, setPlayer] = useState<Player | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      sofifaApi.getPlayer(parseInt(id))
        .then(data => {
          setPlayer(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <div className="p-8 text-[#8b949e]">Loading player profile...</div>;
  if (!player) return <div className="p-8 text-[#8b949e]">Player not found.</div>;

  return (
    <div id="player-profile-screen" className="grid grid-cols-1 md:grid-cols-10 gap-8">
      {/* Left Column: Player Identity Card */}
      <div id="player-identity-col" className="md:col-span-4 space-y-6">
        <div id="player-card" className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 relative overflow-hidden">
          <div className="flex items-start gap-6 relative z-10">
            <div className="relative">
              <div className="w-[120px] h-[120px] rounded-xl bg-[#21262d] flex items-center justify-center text-4xl text-[#3fb950] font-bold border border-[#30363d]">
                {player.commonName?.[0] || player.firstName?.[0]}
              </div>
              <div className="absolute -bottom-2 -right-2 bg-[#161b22] border border-[#30363d] p-1 rounded-lg">
                <span className="text-xs font-medium text-[#8b949e]">{player.country}</span>
              </div>
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-medium text-[#e6edf3] leading-tight">{player.commonName}</h1>
              <p className="text-sm text-[#8b949e] mb-4">{player.firstName} {player.lastName}</p>
              <div className="flex flex-wrap gap-2">
                <span className="bg-[#3fb950] text-[#0d1117] px-2 py-1 rounded-lg text-[10px] font-bold uppercase">{player.position1}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4 mt-8 border-t border-[#30363d] pt-6">
            <div className="text-center">
              <p className="text-[10px] font-medium text-[#8b949e] uppercase mb-1">Age</p>
              <p className="text-lg font-mono text-[#e6edf3]">{player.age}</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-medium text-[#8b949e] uppercase mb-1">Height</p>
              <p className="text-lg font-mono text-[#e6edf3]">{player.height}cm</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-medium text-[#8b949e] uppercase mb-1">Weight</p>
              <p className="text-lg font-mono text-[#e6edf3]">{player.weight}kg</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] font-medium text-[#8b949e] uppercase mb-1">Foot</p>
              <p className="text-lg font-mono text-[#e6edf3] capitalize">{player.foot}</p>
            </div>
          </div>
        </div>

        {/* Rating Hero Card */}
        <div id="rating-card" className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[10px] font-medium text-[#8b949e] mb-2">OVERALL RATING</p>
              <div className="flex items-center gap-4">
                <RatingBadge value={player.overallRating} size="xl" />
                <div className="flex flex-col">
                  <span className="text-xl font-medium text-[#8b949e]">/ {player.potential} POT</span>
                  {player.growth > 0 && (
                    <span className="flex items-center text-[#3fb950] text-sm font-medium">
                      <ArrowUp className="w-4 h-4 mr-1" /> +{player.growth} Growth
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-mono text-[#e6edf3]">€{(player.price / 1000000).toFixed(1)}M</p>
              <p className="text-sm text-[#8b949e]">Value</p>
              <p className="text-lg font-mono text-[#d4a017] mt-2">€{(player.wage / 1000).toFixed(0)}K</p>
              <p className="text-sm text-[#8b949e]">Weekly Wage</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Main Stats Block */}
      <div id="player-stats-col" className="md:col-span-6 space-y-6">
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6 grid grid-cols-2 md:grid-cols-3 gap-8">
          <StatBar label="PAC" value={player.pac} />
          <StatBar label="SHO" value={player.sho} />
          <StatBar label="PAS" value={player.pas} />
          <StatBar label="DRI" value={player.dri} />
          <StatBar label="DEF" value={player.def} />
          <StatBar label="PHY" value={player.phy} />
        </div>
        
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
          <h3 className="text-[#8b949e] text-[10px] font-medium uppercase mb-4 tracking-wider">Position Preferences</h3>
          <div className="flex gap-4">
            <PitchIcon className="text-[#3fb950] w-24 h-24 opacity-50" />
            <div className="flex-1 grid grid-cols-2 gap-4">
              {/* This would be the heatmap, placeholder for now */}
              <div className="bg-[#0d1117] border border-[#30363d] rounded p-4 text-[#8b949e] text-xs text-center flex items-center justify-center italic">
                Heatmap Data for {player.commonName}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
