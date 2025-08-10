import { cn } from '@/lib/utils';

export const PokemonCard = ({ pokemon, onClick, disabled = false }) => {
	return (
		<button
			type='button'
			disabled={disabled}
			className={cn(
				'bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-200 hover:scale-105 cursor-pointer w-full text-left',
				disabled && 'opacity-50 cursor-not-allowed hover:scale-100',
			)}
			onClick={() => onClick?.(pokemon)}
			onKeyDown={(e) => {
				if (e.key === 'Enter' || e.key === ' ') {
					onClick?.(pokemon);
				}
			}}
		>
			<div className='aspect-square bg-gray-100 rounded-lg mb-3 flex items-center justify-center'>
				{pokemon.sprite ? (
					<img src={pokemon.sprite} alt={pokemon.name} className='w-full h-full object-contain' />
				) : (
					<div className='text-gray-400 text-4xl'>🎮</div>
				)}
			</div>
			<div className='text-center'>
				<h3 className='font-semibold text-gray-800 mb-1 capitalize'>{pokemon.name}</h3>
				<div className='flex flex-wrap gap-1 justify-center'>
					{pokemon.types.map((type) => (
						<span key={type} className='text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full'>
							{type}
						</span>
					))}
				</div>
			</div>
		</button>
	);
};
