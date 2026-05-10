import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface MatchResult {
  home_goals: number;
  away_goals: number;
  scorers: Array<{ name: string; minute: number; team: 'home' | 'away' }>;
  events: Array<{ minute: number; type: 'goal' | 'yellow' | 'red' | 'sub'; player: string; team: 'home' | 'away' }>;
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  shots_on_target: { home: number; away: number };
  match_report: string;
}

export const geminiApi = {
  simulateMatch: async (params: {
    myClub: string,
    myFormation: string,
    myOVR: number,
    myATK: number,
    myMID: number,
    myDEF: number,
    top5players: string,
    selectedTactic: string,
    opponent: string,
    oppOVR: number,
    oppATK: number,
    oppMID: number,
    oppDEF: number
  }): Promise<MatchResult> => {
    const prompt = `
      You are a football match simulator.
      
      Home team: ${params.myClub}
      Formation: ${params.myFormation}
      Overall: ${params.myOVR} | Attack: ${params.myATK} | Midfield: ${params.myMID} | Defence: ${params.myDEF}
      Key players: ${params.top5players}
      Tactic: ${params.selectedTactic}
      
      Away team: ${params.opponent}
      Overall: ${params.oppOVR} | Attack: ${params.oppATK} | Midfield: ${params.oppMID} | Defence: ${params.oppDEF}
      
      Simulate this match. Return ONLY valid JSON that matches the following schema:
      {
        "home_goals": number,
        "away_goals": number,
        "scorers": [{"name": string, "minute": number, "team": "home"|"away"}],
        "events": [{"minute": number, "type": "goal"|"yellow"|"red"|"sub", "player": string, "team": "home"|"away"}],
        "possession": {"home": number, "away": number},
        "shots": {"home": number, "away": number},
        "shots_on_target": {"home": number, "away": number},
        "match_report": "2 sentence summary"
      }
    `;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      return JSON.parse(response.text);
    } catch (error) {
      console.error("Gemini Match Sim Error:", error);
      throw error;
    }
  },

  getTransferRecs: async (squadSummary: string, budget: number, availablePlayers: string) => {
    const prompt = `
      Given my squad ${squadSummary} and budget ${budget},
      suggest 3 players to buy from this list ${availablePlayers}.
      Explain why for each. Return ONLY valid JSON:
      {
        "recommendations": [
          { "name": string, "id": number, "reason": string, "estFee": number }
        ]
      }
    `;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      return JSON.parse(response.text);
    } catch (error) {
      console.error("Gemini Scouting Error:", error);
      throw error;
    }
  }
};
