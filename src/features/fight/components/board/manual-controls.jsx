import { Button } from '@/components/button';
import fightEngine from '@/engine/fight-engine';
import { useFightStore } from '@/stores/fight-store';

export const ManualControls = () => {
	const { nextRound, getCurrentFighters } = useFightStore();
	const fighters = getCurrentFighters();

	const runRound = () => {
		const fighters = getCurrentFighters();
		const { pokemonA: fightingPokemonA, pokemonB: fightingPokemonB } = fighters;

		if (!fightingPokemonA || !fightingPokemonB) return;

		const { winner, loser } = fightEngine.pokemonFight(fightingPokemonA, fightingPokemonB);
		nextRound(winner, loser, winner.id === fightingPokemonA.id ? 'TeamA' : 'TeamB');
	};

	return (
		<div className='flex gap-2 items-center'>
			<Button variant='blue' disabled={!fighters.pokemonA || !fighters.pokemonB} type='button' onClick={runRound}>
				Next Round
			</Button>
		</div>
	);
};
