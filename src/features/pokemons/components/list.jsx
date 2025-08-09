import { useInfiniteQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import PokemonRepository from '../../../services/pokemon-repository';
import { PokemonCard } from './pokemon-card';
import { PokemonError } from './pokemon-error';
import { PokemonHeader } from './pokemon-header';
import { PokemonLoadMore } from './pokemon-load-more';
import { PokemonSkeleton } from './pokemon-skeleton';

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
				<PokemonHeader />
				<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'>
					{Array.from({ length: 20 }, (_, index) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading state
						<PokemonSkeleton key={`skeleton-${index}`} />
					))}
				</div>
			</div>
		);
	}

	if (isError) {
		return (
			<div className='w-full max-w-6xl mx-auto p-6'>
				<PokemonHeader />
				<PokemonError error={error} />
			</div>
		);
	}

	const allPokemons = data?.pages.flatMap((page) => page.pokemon) || [];

	return (
		<div className='w-full max-w-6xl mx-auto p-6'>
			<PokemonHeader />

			<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'>
				{allPokemons.map((pokemon) => (
					<PokemonCard key={pokemon.id} pokemon={pokemon} />
				))}
			</div>

			<PokemonLoadMore ref={ref} hasNextPage={hasNextPage} isFetchingNextPage={isFetchingNextPage} />
		</div>
	);
};
