import { useQueries } from '@tanstack/react-query';
import pokemonRepository from '@/services/pokemon-repository';

export const usePokemonsDetails = ({ pokemonUrls }) => {
	return useQueries({
		queries: pokemonUrls.map((url) => pokemonRepository.getPokemonDetailsQueryOptions(url)),
		combine: (results) => {
			return {
				data: results.filter((res) => res.isSuccess).map((result) => result.data),
				pending: results.some((result) => result.isPending),
			};
		},
	});
};
