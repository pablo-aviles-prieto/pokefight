const SKELETON_COUNT = 20;

export const PokemonSkeletonList = () => {
	return (
		<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'>
			{Array.from({ length: SKELETON_COUNT }, (_, index) => (
				// biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading state
				<Skeleton key={`skeleton-${index}`} />
			))}
		</div>
	);
};

function Skeleton() {
	return (
		<div className='bg-white border border-gray-200 rounded-lg p-4 shadow-sm animate-pulse'>
			<div className='aspect-square bg-gray-200 rounded-lg mb-3' />
			<div className='h-4 bg-gray-200 rounded mb-2' />
			<div className='h-3 bg-gray-200 rounded w-16 mx-auto' />
		</div>
	);
}
