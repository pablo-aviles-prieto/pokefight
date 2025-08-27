import { useInfiniteQuery, useQueries } from '@tanstack/react-query';
import pokemonRepository from '@/services/pokemon-repository';

export const useGetPokemons = ({ limit = 20, searchWord = '', types = [] }) => {
	const listQuery = useInfiniteQuery(pokemonRepository.getPokemonsQueryOptions({ limit, searchWord, types }));
	const pokemonUrls = listQuery.data?.pages.flatMap((page) => page.pokemons.map((pokemon) => pokemon.url)) ?? [];

	const detailQueries = useQueries({
		queries: pokemonUrls.map((url) => pokemonRepository.getPokemonDetailsQueryOptions(url)),
		combine: (results) => {
			return {
				data: results.filter((res) => res.isSuccess).map((result) => result.data),
				pending: results.some((result) => result.isPending),
			};
		},
	});

	return {
		...listQuery,
		detailQueries,
		pokemonDetails: detailQueries.data,
		isFetchingDetails: detailQueries.pending,
	};
};
