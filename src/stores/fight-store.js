import { create } from 'zustand';

// ** Types **
// Pokemon: { id, name, types, sprite, stats, isAlive }
// Stats: { hp, attack, defense, speed }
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
// CurrentRound: integer
// Status: 'idle' | 'in-progress' | 'finished' | 'selecting-teams'
// Champion: {id: uuidv4, name: string, slot: 'TeamA' | 'TeamB'} | null
/*
	Settings: {
		mode: 'automatic' | 'manual',
		timeBetweenRounds: number, // milliseconds
	}
*/

export const useFightStore = create((set, get) => ({
	teamA: null,
	teamB: null,
	rounds: [],
	currentRound: 0,
	status: 'idle',
	champion: null,
	settings: {
		mode: 'automatic',
		timeBetweenRounds: 1000,
	},

	computed: {
		get isSelectingTeams() {
			return get().status === 'selecting-teams';
		},
		get isFighting() {
			return get().status === 'in-progress';
		},
		get isFinished() {
			return get().status === 'finished';
		},
	},

	setSettings: (partialSettings) => {
		set({ settings: { ...get().settings, ...partialSettings } });
	},

	addTeam: (team) => {
		// Deselecting the team if it is already selected
		if (get().teamA?.id === team.id) {
			set({ teamA: null });
			return;
		}
		if (get().teamB?.id === team.id) {
			set({ teamB: null });
			return;
		}

		const parsedTeam = {
			id: team.id,
			name: team.name,
			pokemons: team.pokemons.map((pokemon) => ({ ...pokemon, isAlive: true })),
			nextPokemonIndex: 0,
		};

		set((state) => ({
			teamA: !state.teamA ? parsedTeam : state.teamA,
			teamB: state.teamA && !state.teamB ? parsedTeam : state.teamB,
		}));
	},

	removeTeam: (teamId) => {
		set((state) => ({
			teamA: state.teamA.id === teamId ? null : state.teamA,
			teamB: state.teamB.id === teamId ? null : state.teamB,
		}));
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

	resetFight: () =>
		set({
			teamA: null,
			teamB: null,
			rounds: [],
			status: 'idle',
			champion: null,
			currentRound: 0,
		}),

	getCurrentFighters: () => {
		const { teamA, teamB } = get();
		if (!teamA || !teamB) return null;
		return {
			pokemonA: teamA.pokemons[teamA.nextPokemonIndex],
			pokemonB: teamB.pokemons[teamB.nextPokemonIndex],
		};
	},

	markPokemonAsDefeated: (teamSlot) => {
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
				},
			};
		});
	},

	setNextPokemon: (teamSlot) => {
		set((state) => {
			const teamKey = teamSlot === 'TeamA' ? 'teamA' : 'teamB';
			const team = state[teamKey];
			if (!team) return {};
			return {
				[teamKey]: {
					...team,
					nextPokemonIndex: team.nextPokemonIndex + 1,
				},
			};
		});
	},

	markPokemonAsDefeatedAndSetNextPokemon: (teamSlot) => {
		const { markPokemonAsDefeated, setNextPokemon } = get();
		markPokemonAsDefeated(teamSlot);
		setNextPokemon(teamSlot);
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

		const loserTeamSlot = winnerTeamSlot === 'TeamA' ? 'TeamB' : 'TeamA';
		const loserTeam = loserTeamSlot === 'TeamA' ? teamA : teamB;

		get().markPokemonAsDefeatedAndSetNextPokemon(loserTeamSlot);
		if (loserTeam.nextPokemonIndex + 1 >= loserTeam.pokemons.length) {
			get().setChampion(winnerTeamSlot);
		}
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
