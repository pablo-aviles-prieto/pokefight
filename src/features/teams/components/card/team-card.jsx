import { closestCenter, DndContext, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { rectSortingStrategy, SortableContext } from '@dnd-kit/sortable';
import { useEffect, useState } from 'react';
import { CardFooter } from '@/features/teams/components/card/card-footer';
import { CardHeader } from '@/features/teams/components/card/card-header';
import { PokemonCardSlot } from '@/features/teams/components/card/pokemon-card-slot';
import { ReorderSection } from '@/features/teams/components/card/reorder-section';
import { TeamStatus } from '@/features/teams/components/card/team-status';
import { isPokemonDrafted } from '@/features/teams/lib/utils';
import { useDebouncer } from '@/hooks/use-debouncer';
import { cn } from '@/lib/utils';
import { useFightStore } from '@/stores/fight-store';
import { useTeamsStore } from '@/stores/teams-store';

export const TeamCard = ({ team }) => {
	const {
		editingTeamId,
		startEditingTeam,
		removePokemonFromEditingTeam,
		updateEditingTeamName,
		cancelEditingTeam,
		revertTeamToPublishedSnapshot,
		reorderEditingTeamPokemons,
	} = useTeamsStore();
	const {
		teamA: fightingTeamA,
		teamB: fightingTeamB,
		addTeam: addFightingTeam,
		computed: { isSelectingTeams: isSelectingFightingTeams },
	} = useFightStore();
	const [editingName, setEditingName] = useState(team.name);
	const debouncedName = useDebouncer(editingName);

	const isCurrentlyEditing = editingTeamId === team.id;
	const isTeamSelectableToFight = team.pokemons.length === 6 && !isCurrentlyEditing && !team.isDraft;
	const isTeamAlreadySelected = fightingTeamA?.id === team.id || fightingTeamB?.id === team.id;

	// Configure sensors for drag and drop
	const sensors = useSensors(
		useSensor(PointerSensor, {
			activationConstraint: {
				distance: 8,
			},
		}),
		useSensor(KeyboardSensor),
	);

	useEffect(() => {
		if (isCurrentlyEditing && debouncedName.trim() && debouncedName !== team.name) {
			updateEditingTeamName(team.id, debouncedName.trim());
		}
	}, [debouncedName, isCurrentlyEditing, team.id, team.name, updateEditingTeamName]);

	const handleStartEditing = () => {
		setEditingName(team.name);
		startEditingTeam(team.id);
	};

	const handleCancelEditing = () => {
		// Revert to published snapshot if it exists
		if (team.publishedSnapshot) {
			revertTeamToPublishedSnapshot(team.id);
		}
		// Reset the local editing name
		setEditingName(team.name);
		cancelEditingTeam();
	};

	const handleRemovePokemon = (pokemonId) => {
		if (isCurrentlyEditing) {
			removePokemonFromEditingTeam(pokemonId);
		}
	};

	const handleDragEnd = (event) => {
		const { active, over } = event;

		if (active.id !== over.id) {
			const oldIndex = team.pokemons.findIndex((pokemon) => `pokemon-${pokemon.id}` === active.id);
			const newIndex = team.pokemons.findIndex((pokemon) => `pokemon-${pokemon.id}` === over.id);

			if (oldIndex !== -1 && newIndex !== -1) {
				reorderEditingTeamPokemons(oldIndex, newIndex);
			}
		}
	};

	const pokemonSlots = Array.from({ length: 6 }, (_, index) => {
		const pokemon = team?.pokemons[index];
		const publishedPokemon = team?.publishedSnapshot?.pokemons?.[index];

		return {
			id: pokemon ? `pokemon-${pokemon.id}` : `empty-${index}`,
			pokemon,
			isEmpty: !pokemon,
			isDrafted: isPokemonDrafted(pokemon, publishedPokemon),
		};
	});

	// Only include non-empty slots for drag and drop
	const draggableIds = pokemonSlots.filter((slot) => !slot.isEmpty).map((slot) => slot.id);

	const handleTeamClick = (team) => {
		if (isSelectingFightingTeams && isTeamSelectableToFight) {
			addFightingTeam(team);
		}
	};

	return (
		// biome-ignore lint/a11y/useSemanticElements: <This block has nested buttons>
		<div
			role='button'
			tabIndex={0}
			onKeyDown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					handleTeamClick(team);
				}
			}}
			onClick={() => handleTeamClick(team)}
			className={cn(
				'bg-white border flex gap-4 flex-col border-gray-200 rounded-lg p-4 shadow-sm justify-between',
				isSelectingFightingTeams &&
					'[&_button]:pointer-events-none [&_button]:opacity-50 [&_button]:cursor-not-allowed',
				isSelectingFightingTeams &&
					isTeamSelectableToFight &&
					'cursor-pointer border-amber-400 hover:border-amber-500 hover:shadow-md transition-shadow',
				isSelectingFightingTeams && isTeamAlreadySelected && 'border-green-400 hover:border-green-400',
				isSelectingFightingTeams && !isTeamSelectableToFight && 'cursor-not-allowed border-red-400 pointer-events-none',
			)}
		>
			<div className='space-y-3 overflow-hidden'>
				<CardHeader
					isCurrentlyEditing={isCurrentlyEditing}
					editingName={editingName}
					setEditingName={setEditingName}
					handleStartEditing={handleStartEditing}
					handleCancelEditing={handleCancelEditing}
					team={team}
				/>

				<TeamStatus team={team} isCurrentlyEditing={isCurrentlyEditing} handleCancelEditing={handleCancelEditing} />

				<ReorderSection isCurrentlyEditing={isCurrentlyEditing} team={team} />
			</div>

			<div className='space-y-3'>
				<DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
					<SortableContext items={draggableIds} strategy={rectSortingStrategy}>
						<div className='grid grid-cols-3 gap-2'>
							{pokemonSlots.map((slot) => (
								<PokemonCardSlot
									key={slot.id}
									id={slot.id}
									pokemon={slot.pokemon}
									isEmpty={slot.isEmpty}
									isEditMode={isCurrentlyEditing}
									isDrafted={slot.isDrafted}
									isDraggable={isCurrentlyEditing}
									onRemove={handleRemovePokemon}
								/>
							))}
						</div>
					</SortableContext>
				</DndContext>

				<CardFooter
					team={team}
					isCurrentlyEditing={isCurrentlyEditing}
					handleStartEditing={handleStartEditing}
					handleCancelEditing={handleCancelEditing}
				/>
			</div>
		</div>
	);
};
