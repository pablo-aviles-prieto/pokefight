import { useInfiniteQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useInView } from 'react-intersection-observer';
import PokemonRepository from '@/services/pokemon-repository';
import { useTeamsStore } from '@/stores/teams-store';
import { PokemonCard } from './pokemon-card';
import { PokemonError } from './pokemon-error';
import { PokemonHeader } from './pokemon-header';
import { PokemonLoadMore } from './pokemon-load-more';
import { PokemonSkeleton } from './pokemon-skeleton';

export const PokemonsList = () => {
	const { ref, inView } = useInView();
	const { editingTeamId, getEditingTeam, addPokemonToEditingTeam } = useTeamsStore();

	const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError, error } = useInfiniteQuery(
		PokemonRepository.getPokemonsQueryOptions({ limit: 20 }),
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

			{/* Team Editing Status */}
			{editingTeamId && (
				<div className='mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg'>
					<div className='text-blue-800 font-medium'>
						{isTeamFull() ? 'Team is full!' : 'Click on Pokémon to add to your team'}
					</div>
				</div>
			)}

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

			<PokemonLoadMore ref={ref} hasNextPage={hasNextPage} isFetchingNextPage={isFetchingNextPage} />
		</div>
	);
};
