export const PokemonSkeleton = () => {
	return (
		<div className='bg-white border border-gray-200 rounded-lg p-4 shadow-sm animate-pulse'>
			<div className='aspect-square bg-gray-200 rounded-lg mb-3' />
			<div className='h-4 bg-gray-200 rounded mb-2' />
			<div className='h-3 bg-gray-200 rounded w-16 mx-auto' />
		</div>
	);
};
