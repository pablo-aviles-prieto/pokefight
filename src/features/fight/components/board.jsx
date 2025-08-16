import { Modal } from '@/components/modal/modal';
import { useFightStore } from '@/stores/fight-store';

export const FightBoard = () => {
	const {
		teamA,
		teamB,
		resetFight,
		computed: { isFighting },
	} = useFightStore();

	if (!isFighting) return null;

	return (
		<Modal
			isOpen={isFighting}
			onClose={resetFight}
			title='Fight Board'
			closeMessage='Are you sure you want to leave the fight? You will lose all your progress.'
		>
			<div className='flex flex-col gap-4'>
				<div className='flex flex-col gap-2'>
					<h3 className='text-lg font-bold'>Team A</h3>
					<p className='text-sm text-gray-500'>{teamA?.name}</p>
					<div className='flex flex-wrap gap-2'>
						{teamA?.pokemons.map((pokemon) => (
							<div key={pokemon.id} className='text-sm text-gray-500'>
								<img src={pokemon.sprite} alt={pokemon.name} className='w-6 h-6' />
								<span className='text-sm text-gray-500'>{pokemon.name}</span>
							</div>
						))}
					</div>
				</div>
				<div className='flex flex-col gap-2'>
					<h3 className='text-lg font-bold'>Team B</h3>
					<p className='text-sm text-gray-500'>{teamB?.name}</p>
					<div className='flex flex-wrap gap-2'>
						{teamB?.pokemons.map((pokemon) => (
							<div key={pokemon.id} className='text-sm text-gray-500'>
								<img src={pokemon.sprite} alt={pokemon.name} className='w-6 h-6' />
								<span className='text-sm text-gray-500'>{pokemon.name}</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</Modal>
	);
};
