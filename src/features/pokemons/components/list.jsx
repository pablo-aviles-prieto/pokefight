import { useInfiniteQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { SectionWrapper } from '@/components/section-wrapper';
import { PokemonCard } from '@/features/pokemons/components/pokemon-card';
import { PokemonError } from '@/features/pokemons/components/pokemon-error';
import { PokemonLoadMore } from '@/features/pokemons/components/pokemon-load-more';
import { PokemonSearchFilter } from '@/features/pokemons/components/pokemon-search-filter';
import { PokemonSkeleton } from '@/features/pokemons/components/pokemon-skeleton';
import PokemonRepository from '@/services/pokemon-repository';
import { useTeamsStore } from '@/stores/teams-store';

export const PokemonsList = () => {
	const { ref, inView } = useInView();
	const { editingTeamId, getEditingTeam, addPokemonToEditingTeam } = useTeamsStore();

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

	const handlePokemonClick = (pokemon) => {
		if (editingTeamId) {
			addPokemonToEditingTeam(pokemon);
		}
	};

	const isTeamFull = () => {
		if (!editingTeamId) return false;
		const editingTeam = getEditingTeam();
		return editingTeam?.pokemons.length >= 6;
	};

	const isPokemonInTeam = (pokemonId) => {
		if (!editingTeamId) return false;
		const editingTeam = getEditingTeam();
		return editingTeam?.pokemons.some((p) => p.id === pokemonId) || false;
	};

	if (!editingTeamId) return null;

	// TODO: Use the pokemon skeleton in a ternary operator in the allPokemons map renderer
	if (isLoading) {
		return (
			<SectionWrapper title='Pokémon' description='Browse and select Pokémon for your teams'>
				<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'>
					{Array.from({ length: 20 }, (_, index) => (
						// biome-ignore lint/suspicious/noArrayIndexKey: skeleton loading state
						<PokemonSkeleton key={`skeleton-${index}`} />
					))}
				</div>
			</SectionWrapper>
		);
	}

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

			{allPokemons.length > 0 && (
				<div className='mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg'>
					<div className='text-blue-800 font-medium'>
						{isTeamFull() ? 'Team is full!' : 'Click on Pokémon to add to your team'}
					</div>
				</div>
			)}

			{allPokemons.length === 0 ? (
				<div className='text-center py-8'>
					<p className='text-gray-500 text-lg'>
						{searchPokemon || selectedTypes.length > 0
							? 'No Pokémon found matching your filters. Try adjusting your search criteria.'
							: 'No Pokémon available.'}
					</p>
				</div>
			) : (
				<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4'>
					{allPokemons.map((pokemon) => (
						<PokemonCard
							key={pokemon.id}
							pokemon={pokemon}
							onClick={handlePokemonClick}
							disabled={editingTeamId && (isTeamFull() || isPokemonInTeam(pokemon.id))}
						/>
					))}
				</div>
			)}

			<PokemonLoadMore ref={ref} hasNextPage={hasNextPage} isFetchingNextPage={isFetchingNextPage} />
		</SectionWrapper>
	);
};
