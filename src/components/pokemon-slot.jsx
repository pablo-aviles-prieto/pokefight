import { cn } from '@/lib/utils';

export const PokemonSlot = ({
	pokemon,
	isEmpty = false,
	isEditMode = false,
	isDrafted = false,
	isDraggable = false,
	isDragging = false,
	onRemove = undefined,
	displayStats = false,
	className = '',
	...props
}) => {
	const isEditingDraftedPokemon = !isEmpty && isDrafted && isEditMode;
	const isViewingDraftedPokemon = !isEmpty && isDrafted && !isEditMode;
	const isEditingSavedPokemon = !isEmpty && !isDrafted && isEditMode;
	const isViewingSavedPokemon = !isEmpty && !isDrafted && !isEditMode;
	const isEmptyInEditMode = isEmpty && isEditMode;
	const isEmptyInViewMode = isEmpty && !isEditMode;

	return (
		<div
			{...props}
			className={cn(
				'aspect-square rounded-lg flex items-center justify-center relative',
				// Base styles
				'border bg-gray-50',
				// Edit mode styles
				isEditMode && 'border-2 border-dashed',
				// Drag and drop styles
				isDraggable && !isEmpty && isEditMode && 'cursor-grab active:cursor-grabbing',
				isDragging && 'opacity-50 scale-105 z-10',
				// State-based colors
				isEmptyInEditMode && 'border-gray-300 text-gray-400',
				isEmptyInViewMode && 'border-gray-200',
				isEditingDraftedPokemon && 'border-orange-300 bg-orange-50',
				isViewingDraftedPokemon && 'border-orange-200 bg-orange-50',
				isEditingSavedPokemon && 'border-green-300 bg-green-50',
				isViewingSavedPokemon && 'border-gray-200',
				className,
			)}
		>
			{/* Remove button for filled slots in edit mode */}
			{!isEmpty && isEditMode && onRemove && (
				<button
					type='button'
					onClick={(e) => {
						e.stopPropagation();
						onRemove(pokemon.id);
					}}
					className='absolute cursor-pointer -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full size-6 flex items-center justify-center text-xs font-bold transition-colors z-20'
					title='Remove Pokémon'
				>
					×
				</button>
			)}

			{isEmpty ? (
				isEditMode && (
					<div className='text-center'>
						<div className='text-2xl mb-1'>+</div>
						<div className='text-xs'>Empty</div>
					</div>
				)
			) : (
				<div className='text-center space-y-2'>
					<img src={pokemon.sprite} alt={pokemon.name} className='mx-auto size-12 mb-1 object-contain' />
					<p className='text-xs font-medium capitalize'>{pokemon.name}</p>
					{displayStats && (
						<p className='text-[11px] flex gap-0.5 items-center justify-center'>
							{Object.entries(pokemon.stats).map(([key, val]) => (
								<span key={key}>
									{key.substring(0, 3).toUpperCase()}: {val}
								</span>
							))}
						</p>
					)}
				</div>
			)}
		</div>
	);
};
