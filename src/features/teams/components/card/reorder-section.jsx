import { useTeamsStore } from '@/stores/teams-store';

export const ReorderSection = ({ isCurrentlyEditing, team }) => {
	const { randomizeEditingTeamOrder, sortEditingTeamByAttack } = useTeamsStore();

	if (!isCurrentlyEditing || team.pokemons.length < 2) return null;

	return (
		<div className='flex items-center gap-2 w-full'>
			<button
				onClick={randomizeEditingTeamOrder}
				type='button'
				className='w-full cursor-pointer border border-cyan-600 rounded-sm text-cyan-600 hover:text-white hover:bg-cyan-600 p-1'
			>
				Random shuffle
			</button>
			<button
				onClick={sortEditingTeamByAttack}
				type='button'
				className='w-full cursor-pointer border border-amber-500 rounded-sm text-amber-500 hover:text-white hover:bg-amber-500 p-1'
			>
				Order by attack
			</button>
		</div>
	);
};
