import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import pokemonRepository from '@/services/pokemon-repository';

export const usePokemonsByName = ({ searchWord = '', enabled = true }) => {
	const isEnabled = !!searchWord && enabled;
	const { data } = useQuery(pokemonRepository.getTotalPokemonNumberQueryOptions(isEnabled));
	const totalPokemonNumber = data?.count;

	const allPokemonsQuery = useInfiniteQuery(
		pokemonRepository.getPokemonsListQueryOptions({
			limit: totalPokemonNumber,
			enabled: isEnabled && !!totalPokemonNumber,
		}),
	);

	const allPokemons = allPokemonsQuery.data?.pages.flatMap((page) => page.pokemons) ?? [];
	const filteredPokemonsByName =
		allPokemons?.filter((pokemon) => pokemon.name.toLowerCase().includes(searchWord.toLowerCase())) ?? [];

	return { ...allPokemonsQuery, pokemonsByName: filteredPokemonsByName };
};
