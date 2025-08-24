import { PokemonSlot } from '@/components/pokemon-slot';
import { cn } from '@/lib/utils';
import { useFightStore } from '@/stores/fight-store';

export const FightingTeams = () => {
	const { teamA, teamB } = useFightStore();

	return (
		<div className='space-y-4'>
			<Team team={teamA} teamSlot='A' />
			<Team team={teamB} teamSlot='B' />
		</div>
	);
};

function Team({ team, teamSlot }) {
	return (
		<div className='space-y-0.5'>
			<h3 className='text-lg font-bold'>Team {teamSlot}</h3>
			<p className='text-sm text-gray-500'>{team?.name}</p>
			<div className='grid grid-cols-3 sm:grid-cols-6 gap-2'>
				{team?.pokemons.map((pokemon, i) => {
					const nextPokemon = team?.nextPokemonIndex === i;
					return (
						<PokemonSlot
							key={pokemon.id}
							pokemon={pokemon}
							displayStats
							className={cn(
								'border-2 transition-all duration-300',
								pokemon.isAlive ? 'border-green-500' : 'border-red-500 opacity-50',
								nextPokemon && 'border-purple-500 scale-[1.05]',
							)}
						/>
					);
				})}
			</div>
		</div>
	);
}
