import { create } from 'zustand';

// ** Types **
// Pokemon: { id, name, types, sprite, height, weight, stats, isAlive }
// Stats: { hp, attack, defense, specialAttack, specialDefense, speed }
// Team: { id, name, pokemons, nextPokemonIndex }

// ** Fight Store Interface **
//	TeamA: Team | null
//  TeamB: Team | null
/*
  Rounds: {
    round: integer,
    pokemonTeamA: Pokemon,
    pokemonTeamB: Pokemon,
    winnerPokemon: Pokemon,
    loserPokemon: Pokemon,
    winnerTeam: {id: uuidv4, name: string, slot: 'TeamA' | 'TeamB'},
  }[]
*/
// Status: 'idle' | 'in-progress' | 'finished' | 'selecting-teams'
// Champion: {id: uuidv4, name: string, slot: 'TeamA' | 'TeamB'} | null
// CurrentRound: integer

export const useFightStore = create((set, get) => ({
	teamA: null,
	teamB: null,
	rounds: [],
	currentRound: 0,
	status: 'idle',
	champion: null,

	createTeam: (team) => {
		const parsedTeam = {
			id: team.id,
			name: team.name,
			pokemons: team.pokemons.map((pokemon) => ({ ...pokemon, isAlive: true })),
			nextPokemonIndex: 0,
		};
		if (!get().teamA) {
			set({ teamA: parsedTeam });
			return;
		}
		if (!get().teamB) {
			set({ teamB: parsedTeam });
		}
	},

	startSelectingTeams: () => {
		set({ status: 'selecting-teams' });
	},

	startFight: () => {
		const teamA = get().teamA;
		const teamB = get().teamB;
		if (!teamA || !teamB) throw new Error('TeamA and TeamB must be set to start a fight');

		set({ status: 'in-progress', currentRound: 0 });
	},

	resetFight: () => set({ teamA: null, teamB: null, rounds: [], status: 'idle', champion: null, currentRound: 0 }),

	getCurrentFighters: () => {
		const { teamA, teamB } = get();
		if (!teamA || !teamB) return null;
		return {
			pokemonA: teamA.pokemons[teamA.nextPokemonIndex],
			pokemonB: teamB.pokemons[teamB.nextPokemonIndex],
		};
	},

	markPokemonAsDefeatedAndSetNextPokemon: (teamSlot) => {
		set((state) => {
			const teamKey = teamSlot === 'TeamA' ? 'teamA' : 'teamB';
			const team = state[teamKey];
			if (!team) return {};
			const updatedPokemons = [...team.pokemons];
			updatedPokemons[team.nextPokemonIndex].isAlive = false;
			return {
				[teamKey]: {
					...team,
					pokemons: updatedPokemons,
					nextPokemonIndex: team.nextPokemonIndex + 1,
				},
			};
		});
	},

	nextRound: (winnerPokemon, loserPokemon, winnerTeamSlot) => {
		const { currentRound, rounds, teamA, teamB } = get();
		const winnerTeam =
			winnerTeamSlot === 'TeamA'
				? { id: teamA.id, name: teamA.name, slot: 'TeamA' }
				: { id: teamB.id, name: teamB.name, slot: 'TeamB' };

		set((state) => ({
			rounds: [
				...rounds,
				{
					round: currentRound + 1,
					pokemonTeamA: state.teamA.pokemons[state.teamA.nextPokemonIndex],
					pokemonTeamB: state.teamB.pokemons[state.teamB.nextPokemonIndex],
					winnerPokemon,
					loserPokemon,
					winnerTeam,
				},
			],
			currentRound: state.currentRound + 1,
		}));

		get().markPokemonAsDefeatedAndSetNextPokemon(winnerTeamSlot === 'TeamA' ? 'TeamB' : 'TeamA');
	},

	setChampion: (teamSlot) => {
		const { teamA, teamB } = get();
		const champion =
			teamSlot === 'TeamA'
				? { id: teamA.id, name: teamA.name, slot: 'TeamA' }
				: { id: teamB.id, name: teamB.name, slot: 'TeamB' };

		set({ champion, status: 'finished' });
	},
}));
