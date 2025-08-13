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
    winner: Pokemon,
    loser: Pokemon,
    winnerTeam: {id: uuidv4, name: string, slot: 'TeamA' | 'TeamB'},
  }[]
*/
// Status: 'idle' | 'in-progress' | 'finished'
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
	startFight: () => {
		const teamA = get().teamA;
		const teamB = get().teamB;
		if (!teamA || !teamB) throw new Error('TeamA and TeamB must be set to start a fight');

		set({ status: 'in-progress', currentRound: 0 });
	},
	resetFight: () => set({ teamA: null, teamB: null, rounds: [], status: 'idle', champion: null, currentRound: 0 }),
}));
