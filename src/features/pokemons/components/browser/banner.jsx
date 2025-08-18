export const PokemonBanner = ({ isTeamFull }) => {
	return (
		<div className='mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg'>
			<div className='text-blue-800 font-medium'>
				{isTeamFull() ? 'Team is full!' : 'Click on Pokémon to add to your team'}
			</div>
		</div>
	);
};
