import { FightSection } from '@/features/fight/components/section';
import { PokemonsList } from '@/features/pokemons/components/list';
import { Teams } from '@/features/teams/components/teams';

export const App = () => {
	return (
		<div className='min-h-screen bg-gray-50'>
			<Teams />
			<PokemonsList />
			<FightSection />
		</div>
	);
};
