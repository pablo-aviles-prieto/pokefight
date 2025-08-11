import { useTeamsStore } from '@/stores/teams-store';

export const CardFooter = ({ team, isCurrentlyEditing, handleStartEditing, handleCancelEditing }) => {
	const { saveEditingTeam } = useTeamsStore();

	if (isCurrentlyEditing) {
		return (
			<div className='flex gap-2'>
				<button
					type='button'
					onClick={saveEditingTeam}
					className='flex-1 bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition-colors'
				>
					Save Team
				</button>
				{team.publishedSnapshot && (
					<button
						type='button'
						onClick={handleCancelEditing}
						className='flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 px-4 rounded-lg transition-colors'
					>
						{team.isDraft ? 'Revert' : 'Cancel'}
					</button>
				)}
			</div>
		);
	}

	return (
		<button
			type='button'
			onClick={handleStartEditing}
			className='w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition-colors'
		>
			{team.pokemons.length === 0 ? 'Add Pokémon' : 'Edit Team'}
		</button>
	);
};
