import { PokemonsList } from './features/pokemons/components/list';
import { Teams } from './features/teams/components/teams';

export const App = () => {
	return (
		<div className='min-h-screen bg-gray-50'>
			<div className='space-y-8'>
				<Teams />
				<PokemonsList />
			</div>
		</div>
	);
};
