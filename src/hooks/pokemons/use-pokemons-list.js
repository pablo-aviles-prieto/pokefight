import { useInfiniteQuery } from '@tanstack/react-query';
import pokemonRepository from '@/services/pokemon-repository';

export const usePokemonsList = ({ limit = 20, enabled = true }) => {
	const listQuery = useInfiniteQuery(pokemonRepository.getPokemonsListQueryOptions({ limit, enabled }));
	const pokemonsList = listQuery.data?.pages.flatMap((page) => page.pokemons) ?? [];
	return { ...listQuery, pokemonsList };
};
