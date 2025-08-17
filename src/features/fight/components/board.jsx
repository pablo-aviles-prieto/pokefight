import { Modal } from '@/components/modal/modal';
import { PokemonSlot } from '@/components/pokemon-slot';
import { cn } from '@/lib/utils';
import { useFightStore } from '@/stores/fight-store';

export const FightBoard = () => {
	const {
		teamA,
		teamB,
		resetFight,
		currentRound,
		rounds,
		computed: { isFighting },
	} = useFightStore();

	if (!isFighting) return null;

	return (
		<Modal
			isOpen={isFighting}
			onClose={resetFight}
			title='Fight Board'
			closeMessage='Are you sure you want to leave the fight? You will lose all your progress.'
		>
			<div className='text-sm text-gray-500 pb-4'>Current round: {currentRound + 1}</div>

			<section className='space-y-8'>
				{/* TEAMS */}
				<div className='space-y-4'>
					{/* TEAM A */}
					<div className='space-y-0.5'>
						<h3 className='text-lg font-bold'>Team A</h3>
						<p className='text-sm text-gray-500'>{teamA?.name}</p>
						<div className='grid grid-cols-3 sm:grid-cols-6 gap-2'>
							{teamA?.pokemons.map((pokemon, i) => {
								const nextPokemon = teamA?.nextPokemonIndex === i;
								return (
									<PokemonSlot
										key={pokemon.id}
										pokemon={pokemon}
										displayStats
										className={cn(
											'border-2',
											pokemon.isAlive ? 'border-green-500' : 'border-red-500',
											nextPokemon && 'border-purple-500',
										)}
									/>
								);
							})}
						</div>
					</div>

					{/* TEAM B */}
					<div className='space-y-0.5'>
						<h3 className='text-lg font-bold'>Team B</h3>
						<p className='text-sm text-gray-500'>{teamB?.name}</p>
						<div className='grid grid-cols-3 sm:grid-cols-6 gap-2'>
							{teamB?.pokemons.map((pokemon, i) => {
								const nextPokemon = teamB?.nextPokemonIndex === i;
								return (
									<PokemonSlot
										key={pokemon.id}
										pokemon={pokemon}
										displayStats
										className={cn(
											'border-2',
											pokemon.isAlive ? 'border-green-500' : 'border-red-500',
											nextPokemon && 'border-purple-500',
										)}
									/>
								);
							})}
						</div>
					</div>
				</div>

				{/* LOGS */}
				{rounds.length > 0 && (
					<div className='space-y-4'>
						<h3 className='text-lg font-bold'>Battle log:</h3>
						<div className='space-y-0.5 max-h-[150px] overflow-y-auto'>
							{rounds.map((round) => (
								<div key={round?.round} className='text-xs text-gray-600 grid grid-cols-9 gap-1'>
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
										<span className='font-bold'>Winner Team: </span>
										<span>{round?.winnerTeam?.name}</span>
									</p>
								</div>
							))}
						</div>
					</div>
				)}
			</section>
		</Modal>
	);
};
