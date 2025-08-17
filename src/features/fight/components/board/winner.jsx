import { Button } from '@/components/button';
import { useFightStore } from '@/stores/fight-store';

export const FightWinner = () => {
	const { champion, resetFight } = useFightStore();

	if (!champion) return null;

	return (
		<div className='space-y-0.5'>
			<div className='flex gap-4 items-end'>
				<h3 className='text-lg font-bold leading-[2rem]'>Fight Winner</h3>
				<p className='text-sm text-gray-700 leading-[2rem]'>
					<span className='font-semibold'>{champion?.name}</span>
					<span className='ml-2 text-gray-500'>({champion?.slot === 'TeamA' ? 'Team A' : 'Team B'})</span>
				</p>
			</div>
			<Button variant='gray' style='outlined' onClick={resetFight}>
				Go back
			</Button>
		</div>
	);
};
