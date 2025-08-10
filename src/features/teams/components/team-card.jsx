import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useTeamsStore } from '@/stores/teams-store';

const PokemonSlot = ({ pokemon, isEmpty = false, isEditMode = false, onRemove }) => {
	return (
		<div
			className={cn(
				'aspect-square rounded-lg flex items-center justify-center relative',
				isEmpty
					? isEditMode
						? 'border-2 border-dashed border-gray-300 bg-gray-50 text-gray-400'
						: 'border border-gray-200 bg-gray-50'
					: isEditMode
						? 'border-2 border-dashed border-green-300 bg-green-50'
						: 'border border-gray-200 bg-gray-50',
			)}
		>
			{/* Remove button for filled slots in edit mode */}
			{!isEmpty && isEditMode && onRemove && (
				<button
					type='button'
					onClick={() => onRemove(pokemon.id)}
					className='absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full size-6 flex items-center justify-center text-xs font-bold transition-colors'
					title='Remove Pokémon'
				>
					×
				</button>
			)}

			{isEmpty ? (
				isEditMode ? (
					<div className='text-center'>
						<div className='text-2xl mb-1'>+</div>
						<div className='text-xs'>Empty</div>
					</div>
				) : null
			) : (
				<div className='text-center'>
					<img src={pokemon.sprite} alt={pokemon.name} className='mx-auto size-12 mb-1 object-contain' />
					<div className='text-xs font-medium capitalize'>{pokemon.name}</div>
				</div>
			)}
		</div>
	);
};

export const TeamCard = ({ team, onDelete, onUpdate }) => {
	const {
		editingTeamId,
		getEditingTeam,
		addPokemonToEditingTeam,
		saveEditingTeam,
		startEditingTeam,
		removePokemonFromEditingTeam,
	} = useTeamsStore();
	const [editingName, setEditingName] = useState(team.name);

	const isCurrentlyEditing = editingTeamId === team.id;
	const editingTeam = isCurrentlyEditing ? getEditingTeam() : null;

	const handleStartEditing = () => {
		setEditingName(team.name);
		startEditingTeam(team.id);
	};

	const handleSaveTeam = () => {
		if (editingName.trim()) {
			onUpdate(team.id, { name: editingName.trim() });
		}
		saveEditingTeam();
	};

	// const handleCancelEditing = () => {
	// 	setEditingName(team.name);
	// 	saveEditingTeam();
	// };

	const handleKeyDown = (e) => {
		if (e.key === 'Enter') {
			handleSaveTeam();
		}
		// else if (e.key === 'Escape') {
		// 	handleCancelEditing();
		// }
	};

	const handleRemovePokemon = (pokemonId) => {
		if (isCurrentlyEditing) {
			removePokemonFromEditingTeam(pokemonId);
		}
	};

	// Create 6 placeholder slots for edit mode
	const pokemonSlots = Array.from({ length: 6 }, (_, index) => {
		const pokemon = editingTeam?.pokemons[index];
		return {
			id: index,
			pokemon,
			isEmpty: !pokemon,
		};
	});

	return (
		<div className='bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow'>
			{/* Team Header */}
			<div className='flex justify-between items-start mb-3'>
				{isCurrentlyEditing ? (
					<input
						type='text'
						value={editingName}
						onChange={(e) => setEditingName(e.target.value)}
						className={cn(
							'text-lg font-semibold text-gray-800 bg-transparent border-b border-gray-300',
							'focus:outline-none focus:border-blue-500',
						)}
						onKeyDown={handleKeyDown}
						// biome-ignore lint/a11y/noAutofocus: editing mode should focus input
						autoFocus
					/>
				) : (
					<h3 className='text-lg font-semibold text-gray-800'>{team.name}</h3>
				)}

				<div className='flex gap-1'>
					{!isCurrentlyEditing && (
						<button
							type='button'
							onClick={handleStartEditing}
							className='text-blue-500 hover:text-blue-600 p-1'
							title='Edit team'
						>
							✏️
						</button>
					)}
					<button
						type='button'
						onClick={() => onDelete(team.id)}
						className='text-red-500 hover:text-red-600 p-1'
						title='Delete team'
					>
						🗑️
					</button>
				</div>
			</div>

			{/* Team Status */}
			{!isCurrentlyEditing && (
				<div className='mb-3'>
					{team.pokemons.length === 0 ? (
						<div className='text-sm text-gray-400'>No Pokémon added yet</div>
					) : (
						<div className='space-y-2'>
							<div className='text-sm text-gray-600'>
								{team.pokemons.length} Pokémon
								{team.isDraft && <span className='ml-2 text-orange-500'>• Draft</span>}
							</div>
							<div className='grid grid-cols-3 gap-1'>
								{team.pokemons.map((pokemon) => (
									<PokemonSlot key={pokemon.id} pokemon={pokemon} onRemove={handleRemovePokemon} />
								))}
							</div>
						</div>
					)}
				</div>
			)}

			{/* Edit Team Button */}
			{!isCurrentlyEditing && (
				<button
					type='button'
					onClick={handleStartEditing}
					className='w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors mb-3'
				>
					{team.pokemons.length === 0 ? 'Add Pokémon' : 'Edit Team'}
				</button>
			)}

			{/* Pokemon Slots - Only show when editing */}
			{isCurrentlyEditing && (
				<div className='space-y-3'>
					<div className='text-sm text-gray-600 mb-2'>{editingTeam?.pokemons.length || 0}/6 Pokémon</div>

					<div className='grid grid-cols-3 gap-2'>
						{pokemonSlots.map((slot) => (
							<PokemonSlot
								key={slot.id}
								pokemon={slot.pokemon}
								isEmpty={slot.isEmpty}
								isEditMode
								onRemove={handleRemovePokemon}
							/>
						))}
					</div>

					{/* Save/Cancel Buttons */}
					<div className='flex gap-2'>
						<button
							type='button'
							onClick={handleSaveTeam}
							className='flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-colors'
						>
							Save Team
						</button>
						{/* <button
							type='button'
							onClick={handleCancelEditing}
							className='flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors'
						>
							Cancel
						</button> */}
					</div>
				</div>
			)}
		</div>
	);
};
