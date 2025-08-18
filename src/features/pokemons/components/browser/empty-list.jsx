export const PokemonEmptyList = ({ searchPokemon, selectedTypes }) => {
	return (
		<div className='text-center py-8'>
			<p className='text-gray-500 text-lg'>
				{searchPokemon || selectedTypes.length > 0
					? 'No Pokémon found matching your filters. Try adjusting your search criteria.'
					: 'No Pokémon available.'}
			</p>
		</div>
	);
};
