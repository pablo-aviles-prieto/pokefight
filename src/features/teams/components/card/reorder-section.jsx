import { Button } from '@/components/button';
import { useTeamsStore } from '@/stores/teams-store';

export const ReorderSection = ({ isCurrentlyEditing, team }) => {
	const { randomizeEditingTeamOrder, sortEditingTeamByAttack } = useTeamsStore();

	if (!isCurrentlyEditing || team.pokemons.length < 2) return null;

	return (
		<div className='flex items-center gap-2 w-full'>
			<Button variant='cyan' style='outlined' onClick={randomizeEditingTeamOrder} className='w-full'>
				Random shuffle
			</Button>
			<Button variant='orange' style='outlined' onClick={sortEditingTeamByAttack} className='w-full'>
				Order by attack
			</Button>
		</div>
	);
};
