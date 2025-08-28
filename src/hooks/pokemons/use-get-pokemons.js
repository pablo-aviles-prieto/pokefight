import { usePokemonsByName } from '@/hooks/pokemons/use-pokemons-by-name';
import { usePokemonsByTypes } from '@/hooks/pokemons/use-pokemons-by-types';
import { usePokemonsDetails } from '@/hooks/pokemons/use-pokemons-details';
import { usePokemonsList } from '@/hooks/pokemons/use-pokemons-list';

export const useGetPokemons = ({ limit = 20, searchWord = '', types = [] }) => {
	const enabledListQuery = types.length === 0 && !searchWord;
	const enabledByNameQuery = types.length === 0 && !!searchWord;

	const {
		pokemonsList,
		isLoading: isLoadingList,
		isError: isErrorList,
		...listQuery
	} = usePokemonsList({ limit, enabled: enabledListQuery });
	const {
		pokemonsByName,
		isLoading: isLoadingByName,
		isError: isErrorByName,
	} = usePokemonsByName({ searchWord, enabled: enabledByNameQuery });
	const {
		pokemonsByTypes,
		isLoading: isLoadingTypes,
		isError: isErrorTypes,
	} = usePokemonsByTypes({ types, searchWord });

	const rawPokemons = enabledListQuery ? pokemonsList : enabledByNameQuery ? pokemonsByName : pokemonsByTypes;
	const detailQueries = usePokemonsDetails({ pokemonUrls: rawPokemons.map((pokemon) => pokemon.url) });

	const isLoading = isLoadingList || isLoadingByName || isLoadingTypes;
	const isError = isErrorList || isErrorTypes || isErrorByName;

	return {
		...listQuery,
		hasNextPage: enabledListQuery ? listQuery.hasNextPage : false,
		isLoading,
		isError,
		pokemonsDetails: detailQueries.data,
		isFetchingDetails: detailQueries.pending,
	};
};
