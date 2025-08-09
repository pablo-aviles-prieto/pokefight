import { useState } from 'react';

export const TeamCard = ({ team, onEdit, onDelete, onUpdate }) => {
	const [isEditing, setIsEditing] = useState(false);
	const [editingName, setEditingName] = useState(team.name);

	const handleEdit = () => {
		setEditingName(team.name);
		setIsEditing(true);
	};

	const handleSave = () => {
		if (editingName.trim()) {
			onUpdate(team.id, { name: editingName.trim() });
			setIsEditing(false);
		}
	};

	const handleCancel = () => {
		setIsEditing(false);
		setEditingName(team.name);
	};

	const handleKeyDown = (e) => {
		if (e.key === 'Enter') {
			handleSave();
		} else if (e.key === 'Escape') {
			handleCancel();
		}
	};

	return (
		<div className='bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow'>
			{isEditing ? (
				<div className='space-y-3'>
					<input
						type='text'
						value={editingName}
						onChange={(e) => setEditingName(e.target.value)}
						className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
						onKeyDown={handleKeyDown}
						// biome-ignore lint/a11y/noAutofocus: editing mode should focus input
						autoFocus
					/>
					<div className='flex gap-2'>
						<button
							type='button'
							onClick={handleSave}
							className='bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition-colors'
						>
							Save
						</button>
						<button
							type='button'
							onClick={handleCancel}
							className='bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm transition-colors'
						>
							Cancel
						</button>
					</div>
				</div>
			) : (
				<>
					<div className='flex justify-between items-start mb-3'>
						<h3 className='text-lg font-semibold text-gray-800'>{team.name}</h3>
						<div className='flex gap-1'>
							<button
								type='button'
								onClick={handleEdit}
								className='text-blue-500 hover:text-blue-600 p-1'
								title='Edit team'
							>
								✏️
							</button>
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
					<div className='text-sm text-gray-600'>
						{team.pokemons.length === 0 ? (
							<span className='text-gray-400'>No Pokémon added yet</span>
						) : (
							<span>{team.pokemons.length} Pokémon</span>
						)}
					</div>
				</>
			)}
		</div>
	);
};
