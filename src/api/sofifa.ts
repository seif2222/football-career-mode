import axios from 'axios';

const api = axios.create({
  baseURL: '/api/sofifa',
});

export const sofifaApi = {
  getPlayer: (id: number) => api.get(`/player/${id}`).then(res => res.data),
  getTeam: (id: number) => api.get(`/team/${id}`).then(res => res.data),
  getTeamRoster: (id: number, rosterId: number = 260001) => api.get(`/team/${id}/${rosterId}`).then(res => res.data),
  getLeagues: (rosterId: number = 260001) => api.get(`/leagues/${rosterId}`).then(res => res.data),
  getLeagueTeams: (leagueId: number, rosterId: number = 260001) => api.get(`/league/${leagueId}/${rosterId}`).then(res => res.data),
};
