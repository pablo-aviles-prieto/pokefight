import { useInfiniteQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import PokemonRepository from '../../../services/pokemon-repository';

export const PokemonsList = () => {
	const { ref, inView } = useInView();
	const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError, error } = useInfiniteQuery(
		PokemonRepository.getPokemonsQueryOptions({ limit: 20 }),
	);

	useEffect(() => {
		if (inView) {
			fetchNextPage();
		}
	}, [fetchNextPage, inView]);

	if (isLoading) {
		return (
			<div className='w-full max-w-6xl mx-auto p-6'>
				<div className='mb-6'>
					<h2 className='text-3xl font-bold text-gray-800'>Pokémon</h2>
					<p className='text-gray-600 mt-2'>Browse and select Pokémon for your teams</p>
				</div>
				<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'>
					{Array.from({ length: 20 }, (_, index) => (
						<div
							key={`skeleton-${
								// biome-ignore lint/suspicious/noArrayIndexKey: <TODO: remove index>
								index
							}`}
							className='bg-white border border-gray-200 rounded-lg p-4 shadow-sm animate-pulse'
						>
							<div className='aspect-square bg-gray-200 rounded-lg mb-3' />
							<div className='h-4 bg-gray-200 rounded mb-2' />
							<div className='h-3 bg-gray-200 rounded w-16 mx-auto' />
						</div>
					))}
				</div>
			</div>
		);
	}

	if (isError) {
		return (
			<div className='w-full max-w-6xl mx-auto p-6'>
				<div className='mb-6'>
					<h2 className='text-3xl font-bold text-gray-800'>Pokémon</h2>
					<p className='text-gray-600 mt-2'>Browse and select Pokémon for your teams</p>
				</div>
				<div className='bg-red-50 border border-red-200 rounded-lg p-6 text-center'>
					<p className='text-red-600 font-medium'>Error loading Pokémon</p>
					<p className='text-red-500 text-sm mt-1'>{error?.message}</p>
				</div>
			</div>
		);
	}

	const allPokemons = data?.pages.flatMap((page) => page.pokemon) || [];

	return (
		<div className='w-full max-w-6xl mx-auto p-6'>
			<div className='mb-6'>
				<h2 className='text-3xl font-bold text-gray-800'>Pokémon</h2>
				<p className='text-gray-600 mt-2'>Browse and select Pokémon for your teams</p>
			</div>

			<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'>
				{allPokemons.map((pokemon) => (
					<div
						key={pokemon.id}
						className='bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105 cursor-pointer'
					>
						<div className='aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center'>
							{pokemon.sprite ? (
								<img src={pokemon.sprite} alt={pokemon.name} className='w-full h-full object-contain' />
							) : (
								<div className='text-gray-400 text-4xl'>🎮</div>
							)}
						</div>
						<div className='text-center'>
							<h3 className='font-semibold text-gray-800 mb-1 capitalize'>{pokemon.name}</h3>
							<div className='flex flex-wrap gap-1 justify-center'>
								{pokemon.types.map((type) => (
									<span key={type} className='text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full'>
										{type}
									</span>
								))}
							</div>
						</div>
					</div>
				))}
			</div>

			{hasNextPage && (
				<div ref={ref} className='flex justify-center py-8'>
					{isFetchingNextPage ? (
						<div className='flex items-center space-x-2'>
							<div className='animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600'></div>
							<span className='text-gray-600'>Loading more Pokémon...</span>
						</div>
					) : (
						<div className='text-gray-400'>Scroll to load more</div>
					)}
				</div>
			)}
		</div>
	);
};
