import { PokemonCard } from '@/features/pokemons/components/card';
import { useTeamsStore } from '@/stores/teams-store';

export const PokemonList = ({ allPokemons, isTeamFull }) => {
	const { editingTeamId, getEditingTeam, addPokemonToEditingTeam } = useTeamsStore();

	const handlePokemonClick = (pokemon) => {
		if (editingTeamId) {
			addPokemonToEditingTeam(pokemon);
		}
	};

	const isPokemonInTeam = (pokemonId) => {
		if (!editingTeamId) return false;
		const editingTeam = getEditingTeam();
		return editingTeam?.pokemons.some((p) => p.id === pokemonId) || false;
	};

	return (
		<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'>
			{allPokemons.map((pokemon) => (
				<PokemonCard
					key={pokemon.id}
					pokemon={pokemon}
					onClick={handlePokemonClick}
					disabled={editingTeamId && (isTeamFull() || isPokemonInTeam(pokemon.id))}
				/>
			))}
		</div>
	);
};
