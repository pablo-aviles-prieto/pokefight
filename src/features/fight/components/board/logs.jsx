import { useFightStore } from '@/stores/fight-store';

export const FightLogs = () => {
	const { rounds } = useFightStore();
	if (rounds.length === 0) return null;

	return (
		<div className='space-y-4'>
			<h3 className='text-lg font-bold'>Battle log:</h3>
			<div className='space-y-0.5 h-[150px] overflow-y-auto'>
				{rounds.map((round) => (
					<div
						key={round?.round}
						className='text-xs text-gray-600 grid grid-flow-col auto-cols-max gap-4 md:grid-cols-9 md:gap-1 overflow-x-auto no-scrollbar'
					>
						<p>
							<span className='font-bold'>Round: </span>
							<span>{round?.round}</span>
						</p>
						<p className='col-span-2'>
							<span className='font-bold'>{round.pokemonTeamA.name}</span> vs{' '}
							<span className='font-bold'>{round.pokemonTeamB.name}</span>
						</p>
						<p className='col-span-2'>
							<span className='font-bold'>Winner: </span>
							<span>{round?.winnerPokemon?.name}</span>
						</p>
						<p className='col-span-2'>
							<span className='font-bold'>Loser: </span>
							<span>{round?.loserPokemon?.name}</span>
						</p>
						<p className='col-span-2'>
							<span className='font-bold truncate'>Winner Team: </span>
							<span className='truncate'>{round?.winnerTeam?.name}</span>
						</p>
					</div>
				))}
			</div>
		</div>
	);
};
