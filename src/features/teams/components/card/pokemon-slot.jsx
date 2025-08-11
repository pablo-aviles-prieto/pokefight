import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { cn } from '@/lib/utils';

export const PokemonSlot = ({
	pokemon,
	isEmpty = false,
	isEditMode = false,
	isDrafted = false,
	onRemove,
	id,
	isDraggable = false,
}) => {
	const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
		id: id || `pokemon-${pokemon?.id || 'empty'}`,
		disabled: !isDraggable || isEmpty || !isEditMode,
	});

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
	};

	const isEditingDraftedPokemon = !isEmpty && isDrafted && isEditMode;
	const isViewingDraftedPokemon = !isEmpty && isDrafted && !isEditMode;
	const isEditingSavedPokemon = !isEmpty && !isDrafted && isEditMode;
	const isViewingSavedPokemon = !isEmpty && !isDrafted && !isEditMode;
	const isEmptyInEditMode = isEmpty && isEditMode;
	const isEmptyInViewMode = isEmpty && !isEditMode;

	return (
		<div
			ref={setNodeRef}
			style={style}
			{...attributes}
			{...listeners}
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
