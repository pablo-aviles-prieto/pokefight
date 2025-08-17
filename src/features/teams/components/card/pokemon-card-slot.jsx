import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { PokemonSlot } from '@/components/pokemon-slot';

export const PokemonCardSlot = ({
	id,
	pokemon,
	isEmpty = false,
	isEditMode = false,
	isDrafted = false,
	isDraggable = false,
	onRemove = undefined,
}) => {
	const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
		id: id || `pokemon-${pokemon?.id || 'empty'}`,
		disabled: !isDraggable || isEmpty || !isEditMode,
	});

	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
	};

	return (
		<PokemonSlot
			pokemon={pokemon}
			isEmpty={isEmpty}
			isEditMode={isEditMode}
			isDrafted={isDrafted}
			isDraggable={isDraggable}
			isDragging={isDragging}
			onRemove={onRemove}
			ref={setNodeRef}
			style={style}
			{...attributes}
			{...listeners}
		/>
	);
};
