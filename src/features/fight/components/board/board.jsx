import { Modal } from '@/components/modal/modal';
import { FightLogs } from '@/features/fight/components/board/logs';
import { FightingTeams } from '@/features/fight/components/board/teams';
import { useFightStore } from '@/stores/fight-store';

export const FightBoard = () => {
	const {
		resetFight,
		currentRound,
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
			<div className='text-sm text-gray-500 pb-4'>Current round: {currentRound + 1}</div>

			<section className='space-y-8'>
				<FightingTeams />
				<FightLogs />
			</section>
		</Modal>
	);
};
