import { Button } from '@/components/button';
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
						<Button variant='orange' style='outlined' onClick={handleCancelEditing} title='Revert changes'>
							Revert
						</Button>
					)}
					<Button variant='green' style='outlined' onClick={() => saveTeamById(team.id)} title='Save draft'>
						Save draft
					</Button>
				</div>
			)}
		</div>
	);
};
