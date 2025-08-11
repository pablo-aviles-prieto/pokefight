import { cn } from '@/lib/utils';
import { useTeamsStore } from '@/stores/teams-store';

export const CardHeader = ({
	isCurrentlyEditing,
	team,
	editingName,
	setEditingName,
	handleStartEditing,
	handleCancelEditing,
}) => {
	const { deleteTeam, saveEditingTeam } = useTeamsStore();

	const hasNameChanged = team.publishedSnapshot?.name && team.name !== team.publishedSnapshot.name;
	const previousName = team.publishedSnapshot?.name;

	const handleKeyDown = (e) => {
		if (e.key === 'Enter') {
			saveEditingTeam();
		} else if (e.key === 'Escape') {
			handleCancelEditing();
		}
	};

	return (
		<div className='flex justify-between items-start'>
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
				<div className='flex gap-3 items-center'>
					<h3 className='text-lg font-semibold text-gray-800'>{team.name}</h3>
					{hasNameChanged && <span className='text-sm text-orange-500 italic'>({previousName})</span>}
				</div>
			)}

			<div className='flex gap-1'>
				<button
					type='button'
					onClick={handleStartEditing}
					className='cursor-pointer text-blue-500 hover:text-blue-600 p-1'
					title='Edit team'
				>
					✏️
				</button>
				<button
					type='button'
					onClick={() => deleteTeam(team.id)}
					className='cursor-pointer text-red-500 hover:text-red-600 p-1'
					title='Delete team'
				>
					🗑️
				</button>
			</div>
		</div>
	);
};
