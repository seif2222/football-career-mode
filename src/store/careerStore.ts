import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Player {
  id: number;
  commonName: string;
  firstName: string;
  lastName: string;
  country: string;
  age: number;
  height: number;
  weight: number;
  foot: string;
  overallRating: number;
  potential: number;
  growth: number;
  price: number;
  wage: number;
  buyout?: number;
  pac: number;
  sho: number;
  pas: number;
  dri: number;
  def: number;
  phy: number;
  position1: string;
  weakFoot: number;
  skillMoves: number;
  internationalRep: number;
  accelerationType: string;
  teams: any[];
}

export interface CareerState {
  currentClubId: string | null;
  clubName: string | null;
  budget: number;
  season: number;
  squad: Player[];
  standings: any[];
  transfers: any[];
  
  // Actions
  setClub: (clubId: string, clubName: string, initialBudget: number) => void;
  updateBudget: (amount: number) => void;
  addToSquad: (player: Player) => void;
  removeFromSquad: (playerId: number) => void;
  nextSeason: () => void;
}

export const useCareerStore = create<CareerState>()(
  persist(
    (set) => ({
      currentClubId: null,
      clubName: null,
      budget: 0,
      season: 1,
      squad: [],
      standings: [],
      transfers: [],

      setClub: (clubId, clubName, initialBudget) => 
        set({ currentClubId: clubId, clubName, budget: initialBudget, squad: [], season: 1 }),
      
      updateBudget: (amount) => 
        set((state) => ({ budget: state.budget + amount })),
      
      addToSquad: (player) => 
        set((state) => ({ squad: [...state.squad, player] })),
      
      removeFromSquad: (playerId) => 
        set((state) => ({ squad: state.squad.filter(p => p.id !== playerId) })),
      
      nextSeason: () => 
        set((state) => ({ season: state.season + 1 })),
    }),
    {
      name: 'career-storage',
    }
  )
);
