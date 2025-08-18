import { FightSection } from '@/features/fight/components/section';
import { PokemonBrowser } from '@/features/pokemons/components/browser/browser';
import { Teams } from '@/features/teams/components/teams';

export const App = () => {
	return (
		<div className='min-h-screen bg-gray-50'>
			<Teams />
			<PokemonBrowser />
			<FightSection />
		</div>
	);
};
