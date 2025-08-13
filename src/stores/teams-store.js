import { v4 as uuidv4 } from 'uuid';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

// ** Types **
// PublishedSnapshot: { name, pokemons }
// Pokemon: { id, name, types, sprite, height, weight, stats }
// Stats: { hp, attack, defense, specialAttack, specialDefense, speed }

// ** Team Store Interface **
/*
	Teams: {
		id: uuidv4,
		name: string,
		pokemons: Pokemon[],
		isDraft: boolean,£
		publishedSnapshot: PublishedSnapshot
	}[]
*/
// editingTeamId: uuidv4 | null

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
					publishedSnapshot: null,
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

			updateEditingTeamName: (teamId, newName) => {
				set((state) => ({
					teams: state.teams.map((team) => {
						if (team.id !== teamId) return team;

						const isNewName = newName !== team.name;
						return { ...team, name: newName, isDraft: isNewName };
					}),
				}));
			},

			revertTeamToPublishedSnapshot: (teamId) => {
				const state = get();
				const team = state.getTeamById(teamId);

				if (!team || !team.publishedSnapshot) return;

				set((state) => ({
					teams: state.teams.map((team) => {
						if (team.id !== teamId) return team;

						return {
							...team,
							name: team.publishedSnapshot.name,
							pokemons: [...team.publishedSnapshot.pokemons],
							isDraft: false,
						};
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
						isDraft: true,
					});
				}
			},

			removePokemonFromEditingTeam: (pokemonId) => {
				const state = get();
				const editingTeam = state.getEditingTeam();

				if (!editingTeam) return;

				state.updateTeam(state.editingTeamId, {
					pokemons: editingTeam.pokemons.filter((p) => p.id !== pokemonId),
					isDraft: true,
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
					isDraft: true,
				});
			},

			reorderEditingTeamPokemons: (oldIndex, newIndex) => {
				const state = get();
				const editingTeam = state.getEditingTeam();

				if (!editingTeam) return;

				const pokemons = [...editingTeam.pokemons];
				const [movedPokemon] = pokemons.splice(oldIndex, 1);
				pokemons.splice(newIndex, 0, movedPokemon);

				state.updateTeam(state.editingTeamId, {
					pokemons,
					isDraft: true,
				});
			},

			sortEditingTeamByAttack: () => {
				const state = get();
				const editingTeam = state.getEditingTeam();

				if (!editingTeam) return;

				const sorted = [...editingTeam.pokemons].sort((a, b) => {
					return b.stats.attack - a.stats.attack; // Highest to lowest
				});

				state.updateTeam(state.editingTeamId, {
					pokemons: sorted,
					isDraft: true,
				});
			},

			saveEditingTeam: () => {
				const state = get();
				if (state.editingTeamId) {
					state.updateTeam(state.editingTeamId, {
						isDraft: false,
						publishedSnapshot: {
							pokemons: state.getEditingTeam().pokemons,
							name: state.getEditingTeam().name,
						},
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

			saveTeamById: (teamId) => {
				const state = get();
				if (teamId) {
					state.updateTeam(teamId, {
						isDraft: false,
						publishedSnapshot: {
							pokemons: state.getTeamById(teamId).pokemons,
							name: state.getTeamById(teamId).name,
						},
					});
				}
			},
		}),
		{
			name: 'poke-fight-teams',
			storage: createJSONStorage(() => localStorage),
			partialize: (state) => ({
				teams: state.teams,
			}),
		},
	),
);
