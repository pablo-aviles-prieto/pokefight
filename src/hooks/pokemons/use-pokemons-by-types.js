import { useQueries } from '@tanstack/react-query';
import pokemonRepository from '@/services/pokemon-repository';

export const usePokemonsByTypes = ({ types = [], searchWord = '' }) => {
	const pokemonsByTypesQuery = useQueries({
		queries: types.map((type) => pokemonRepository.getPokemonsByTypeQueryOptions(type)),
		combine: (results) => {
			const allData = results.map((r) => r.data ?? []);
			const isLoading = results.some((r) => r.isLoading);
			const isError = results.some((r) => r.isError);

			if (allData.length === 0) {
				return { data: [], isLoading, isError };
			}

			const [firstList, ...restLists] = allData;
			const intersection = firstList.filter((pokemonCandidate) =>
				restLists.every((list) => list.some((pokemon) => pokemon.url === pokemonCandidate.url)),
			);

			return { data: intersection, isLoading, isError };
		},
	});

	let pokemonsIntersected = pokemonsByTypesQuery?.data;

	if (searchWord && pokemonsByTypesQuery?.data) {
		pokemonsIntersected = pokemonsByTypesQuery.data.filter((pokemon) =>
			pokemon.name.toLowerCase().includes(searchWord.toLowerCase()),
		);
	}

	return { ...pokemonsByTypesQuery, pokemonsByTypes: pokemonsIntersected };
};
