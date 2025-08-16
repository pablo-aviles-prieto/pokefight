import { Button } from '@/components/button';
import { useTeamsStore } from '@/stores/teams-store';

export const CardFooter = ({ team, isCurrentlyEditing, handleStartEditing, handleCancelEditing }) => {
	const { saveEditingTeam } = useTeamsStore();

	if (isCurrentlyEditing) {
		return (
			<div className='flex gap-2'>
				<Button variant='green' onClick={saveEditingTeam} className='w-full'>
					Save Team
				</Button>
				{team.publishedSnapshot && (
					<Button variant='gray' onClick={handleCancelEditing} className='w-full'>
						{team.isDraft ? 'Revert' : 'Cancel'}
					</Button>
				)}
			</div>
		);
	}

	return (
		<Button variant='blue' onClick={handleStartEditing} className='w-full'>
			{team.pokemons.length === 0 ? 'Add Pokémon' : 'Edit Team'}
		</Button>
	);
};
