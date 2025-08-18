export const LoadMoreSection = ({ ref, hasNextPage, isFetchingNextPage }) => {
	if (!hasNextPage) return null;

	return (
		<div ref={ref} className='flex justify-center py-8'>
			{isFetchingNextPage ? (
				<div className='flex items-center space-x-2'>
					<div className='animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600' />
					<span className='text-gray-600'>Loading more Pokémon...</span>
				</div>
			) : (
				<div className='text-gray-400'>Scroll to load more</div>
			)}
		</div>
	);
};
