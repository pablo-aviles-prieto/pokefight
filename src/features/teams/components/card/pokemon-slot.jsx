import { cn } from '@/lib/utils';

export const PokemonSlot = ({ pokemon, isEmpty = false, isEditMode = false, onRemove }) => {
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
					className='absolute cursor-pointer -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full size-6 flex items-center justify-center text-xs font-bold transition-colors'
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
