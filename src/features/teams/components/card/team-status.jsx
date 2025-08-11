import { useTeamsStore } from '@/stores/teams-store';

export const TeamStatus = ({ team, isCurrentlyEditing, handleCancelEditing }) => {
	const { saveTeamById, randomizeEditingTeamOrder, sortEditingTeamByAttack } = useTeamsStore();

	if (isCurrentlyEditing) {
		return (
			<>
				<div className='text-sm text-gray-600 min-h-8 flex items-center'>{team.pokemons.length || 0}/6 Pokémon</div>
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
			</>
		);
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
					<button
						type='button'
						onClick={handleCancelEditing}
						className='cursor-pointer border border-orange-500 rounded-sm hover:text-white hover:bg-orange-500 p-1'
						title='Revert changes'
					>
						Revert
					</button>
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
