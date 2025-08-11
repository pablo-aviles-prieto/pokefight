import { useEffect, useState } from 'react';
import { CardFooter } from '@/features/teams/components/card/card-footer';
import { CardHeader } from '@/features/teams/components/card/card-header';
import { PokemonSlot } from '@/features/teams/components/card/pokemon-slot';
import { TeamStatus } from '@/features/teams/components/card/team-status';
import { useDebouncer } from '@/hooks/use-debouncer';
import { isPokemonDrafted } from '@/lib/utils';
import { useTeamsStore } from '@/stores/teams-store';

export const TeamCard = ({ team }) => {
	const {
		editingTeamId,
		startEditingTeam,
		removePokemonFromEditingTeam,
		updateEditingTeamName,
		cancelEditingTeam,
		revertTeamToPublishedSnapshot,
	} = useTeamsStore();
	const [editingName, setEditingName] = useState(team.name);
	const debouncedName = useDebouncer(editingName);

	const isCurrentlyEditing = editingTeamId === team.id;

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
	const pokemonSlots = Array.from({ length: 6 }, (_, index) => {
		const pokemon = team?.pokemons[index];
		const publishedPokemon = team?.publishedSnapshot?.pokemons?.[index];

		return {
			id: index,
			pokemon,
			isEmpty: !pokemon,
			isDrafted: isPokemonDrafted(pokemon, publishedPokemon),
		};
	});

	return (
		<div className='bg-white border space-y-3 border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow'>
			<CardHeader
				isCurrentlyEditing={isCurrentlyEditing}
				editingName={editingName}
				setEditingName={setEditingName}
				handleStartEditing={handleStartEditing}
				handleCancelEditing={handleCancelEditing}
				team={team}
			/>

			<TeamStatus team={team} isCurrentlyEditing={isCurrentlyEditing} handleCancelEditing={handleCancelEditing} />

			<div className='grid grid-cols-3 gap-2'>
				{pokemonSlots.map((slot) => (
					<PokemonSlot
						key={slot.id}
						pokemon={slot.pokemon}
						isEmpty={slot.isEmpty}
						isEditMode={isCurrentlyEditing}
						isDrafted={slot.isDrafted}
						onRemove={handleRemovePokemon}
					/>
				))}
			</div>

			<CardFooter
				team={team}
				isCurrentlyEditing={isCurrentlyEditing}
				handleStartEditing={handleStartEditing}
				handleCancelEditing={handleCancelEditing}
			/>
		</div>
	);
};
