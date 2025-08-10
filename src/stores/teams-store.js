import { v4 as uuidv4 } from 'uuid';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

// teams: {id: uuidv4, name: string, pokemons: any[], isDraft: boolean}[]

export const useTeamsStore = create(
	persist(
		(set, get) => ({
			teams: [],
			editingTeamId: null,

			createTeam: (teamData) => {
				const newTeam = {
					id: uuidv4(),
					name: teamData?.name || 'New Team',
					pokemons: teamData?.pokemons || [],
					isDraft: true,
				};

				set((state) => ({
					teams: [...state.teams, newTeam],
					editingTeamId: newTeam.id,
				}));
			},

			updateTeam: (teamId, updatedTeamData) => {
				set((state) => ({
					teams: state.teams.map((team) => {
						if (team.id !== teamId) return team;

						const updated = { ...team, ...updatedTeamData };
						if (!updated.pokemons) {
							updated.pokemons = [];
						}
						return updated;
					}),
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

			getEditingTeam: () => {
				const state = get();
				return state.editingTeamId ? state.getTeamById(state.editingTeamId) : null;
			},

			// isTeamFull: (teamId) => {
			// 	const team = get().getTeamById(teamId);
			// 	return team ? team.pokemons.length >= 6 : false;
			// },

			startEditingTeam: (teamId) => {
				set({
					editingTeamId: teamId,
				});
			},

			addPokemonToEditingTeam: (pokemon) => {
				const state = get();
				const editingTeam = state.getEditingTeam();

				if (!editingTeam) return;

				// Check if pokemon is already in the team
				const isAlreadyInTeam = editingTeam.pokemons.some((p) => p.id === pokemon.id);
				if (!isAlreadyInTeam && editingTeam.pokemons.length < 6) {
					state.updateTeam(state.editingTeamId, {
						pokemons: [...editingTeam.pokemons, pokemon],
					});
				}
			},

			removePokemonFromEditingTeam: (pokemonId) => {
				const state = get();
				const editingTeam = state.getEditingTeam();

				if (!editingTeam) return;

				state.updateTeam(state.editingTeamId, {
					pokemons: editingTeam.pokemons.filter((p) => p.id !== pokemonId),
				});
			},

			randomizeEditingTeamOrder: () => {
				const state = get();
				const editingTeam = state.getEditingTeam();

				if (!editingTeam) return;

				// Could use Fisher–Yates algorithm for more robust shuffle
				const shuffled = [...editingTeam.pokemons].sort(() => Math.random() - 0.5);
				state.updateTeam(state.editingTeamId, {
					pokemons: shuffled,
				});
			},

			sortEditingTeamByAttack: () => {
				const state = get();
				const editingTeam = state.getEditingTeam();

				if (!editingTeam) return;

				const sorted = [...editingTeam.pokemons].sort((a, b) => {
					const attackA = a.stats?.find((stat) => stat.name === 'attack')?.value || 0;
					const attackB = b.stats?.find((stat) => stat.name === 'attack')?.value || 0;
					return attackB - attackA;
				});

				state.updateTeam(state.editingTeamId, {
					pokemons: sorted,
				});
			},

			saveEditingTeam: () => {
				const state = get();
				if (state.editingTeamId) {
					state.updateTeam(state.editingTeamId, {
						isDraft: false,
					});
				}
				set({
					editingTeamId: null,
				});
			},

			cancelEditingTeam: () => {
				set({
					editingTeamId: null,
				});
			},
		}),
		{
			name: 'poke-fight-teams',
			storage: createJSONStorage(() => localStorage),
		},
	),
);
