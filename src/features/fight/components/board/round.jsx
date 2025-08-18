import { useFightStore } from '@/stores/fight-store';

export const FightRound = () => {
	const { teamA, teamB, currentRound } = useFightStore();

	return (
		<div className='text-sm text-gray-700'>
			Current round: {currentRound + 1}
			<span className='text-gray-500 font-semibold'>
				{' '}
				- {teamA?.pokemons[teamA.nextPokemonIndex]?.name} vs {teamB?.pokemons[teamB.nextPokemonIndex]?.name}
			</span>
		</div>
	);
};
