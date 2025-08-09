import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export const useTeamsStore = create(
	persist(
		(set, get) => ({
			teams: [],

			addTeam: (team) => {
				set((state) => ({
					teams: [...state.teams, { ...team, id: Date.now().toString() }],
				}));
			},

			updateTeam: (teamId, updatedTeam) => {
				set((state) => ({
					teams: state.teams.map((team) => (team.id === teamId ? { ...team, ...updatedTeam } : team)),
				}));
			},

			deleteTeam: (teamId) => {
				set((state) => ({
					teams: state.teams.filter((team) => team.id !== teamId),
				}));
			},

			getTeamById: (teamId) => {
				const state = get();
				return state.teams.find((team) => team.id === teamId);
			},
		}),
		{
			name: 'teams-storage',
			storage: createJSONStorage(() => localStorage),
		},
	),
);
