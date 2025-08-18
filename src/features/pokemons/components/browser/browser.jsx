import { useInfiniteQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { SectionWrapper } from '@/components/section-wrapper';
import { PokemonBanner } from '@/features/pokemons/components/browser/banner';
import { PokemonEmptyList } from '@/features/pokemons/components/browser/empty-list';
import { PokemonList } from '@/features/pokemons/components/browser/list';
import { PokemonSearchFilter } from '@/features/pokemons/components/browser/search-filter';
import { PokemonSkeletonList } from '@/features/pokemons/components/browser/skeleton';
import { PokemonError } from '@/features/pokemons/components/error';
import { LoadMoreSection } from '@/features/pokemons/components/load-more-section';
import PokemonRepository from '@/services/pokemon-repository';
import { useTeamsStore } from '@/stores/teams-store';

export const PokemonBrowser = () => {
	const { ref, inView } = useInView();
	const { editingTeamId, getEditingTeam } = useTeamsStore();

	// Search and filter state
	const [searchPokemon, setSearchPokemon] = useState('');
	const [selectedTypes, setSelectedTypes] = useState([]);

	const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError, error } = useInfiniteQuery(
		PokemonRepository.getPokemonsQueryOptions({ limit: 20, searchWord: searchPokemon, types: selectedTypes }),
	);

	useEffect(() => {
		if (inView) {
			fetchNextPage();
		}
	}, [fetchNextPage, inView]);

	const isTeamFull = () => {
		if (!editingTeamId) return false;
		const editingTeam = getEditingTeam();
		return editingTeam?.pokemons.length >= 6;
	};

	if (!editingTeamId) return null;

	if (isError) {
		return (
			<SectionWrapper title='Pokémon' description='Browse and select Pokémon for your teams'>
				<PokemonError error={error} />
			</SectionWrapper>
		);
	}

	const allPokemons = data?.pages.flatMap((page) => page.pokemons) || [];

	return (
		<SectionWrapper title='Pokémon' description='Browse and select Pokémon for your teams'>
			<PokemonSearchFilter
				search={searchPokemon}
				setSearch={setSearchPokemon}
				selectedTypes={selectedTypes}
				setSelectedTypes={setSelectedTypes}
			/>

			{allPokemons.length > 0 && <PokemonBanner isTeamFull={isTeamFull} />}

			{isLoading ? (
				<PokemonSkeletonList />
			) : allPokemons.length === 0 ? (
				<PokemonEmptyList searchPokemon={searchPokemon} selectedTypes={selectedTypes} />
			) : (
				<PokemonList allPokemons={allPokemons} isTeamFull={isTeamFull} />
			)}

			<LoadMoreSection ref={ref} hasNextPage={hasNextPage} isFetchingNextPage={isFetchingNextPage} />
		</SectionWrapper>
	);
};
