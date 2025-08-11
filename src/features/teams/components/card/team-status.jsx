import { useTeamsStore } from '@/stores/teams-store';

export const TeamStatus = ({ team, isCurrentlyEditing, handleCancelEditing }) => {
	const { saveTeamById } = useTeamsStore();

	if (isCurrentlyEditing) {
		return <div className='text-sm text-gray-600 min-h-8 flex items-center'>{team.pokemons.length || 0}/6 Pokémon</div>;
	}

	if (team.pokemons.length === 0) {
		return <div className='text-sm text-gray-400 min-h-8'>No Pokémon added yet</div>;
	}

	return (
		<div className='text-sm text-gray-600 flex items-center gap-2 min-h-8'>
			{team.pokemons.length} Pokémon
			{team.isDraft && (
				<div className='inline-flex items-center gap-2 text-orange-500'>
					<span>• Draft</span>
					{team.publishedSnapshot && (
						<button
							type='button'
							onClick={handleCancelEditing}
							className='cursor-pointer border border-orange-500 rounded-sm hover:text-white hover:bg-orange-500 p-1'
							title='Revert changes'
						>
							Revert
						</button>
					)}
					<button
						type='button'
						onClick={() => saveTeamById(team.id)}
						className='cursor-pointer border border-green-500 rounded-sm text-green-500 hover:text-white hover:bg-green-500 p-1'
						title='Save draft'
					>
						Save draft
					</button>
				</div>
			)}
		</div>
	);
};
