export const PokemonError = ({ error }) => {
	return (
		<div className='bg-red-50 border border-red-200 rounded-lg p-6 text-center'>
			<p className='text-red-600 font-medium'>Error loading Pokémon</p>
			<p className='text-red-500 text-sm mt-1'>{error?.message}</p>
		</div>
	);
};
