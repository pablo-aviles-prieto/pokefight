import { Button } from '@/components/button';
import { useFightStore } from '@/stores/fight-store';

export const SettingsActions = () => {
	const {
		startFight,
		resetFight,
		teamA,
		teamB,
		startSelectingTeams,
		computed: { isSelectingTeams: isSelectingFightingTeams },
	} = useFightStore();

	return (
		<div className='flex items-center gap-8'>
			{isSelectingFightingTeams ? (
				<Button variant='red' onClick={resetFight} className='truncate'>
					Cancel Team Selection
				</Button>
			) : (
				<Button className='truncate' variant='amber' disabled={teamA && teamB} onClick={startSelectingTeams}>
					Select Teams
				</Button>
			)}
			<Button className='truncate' variant='blue' disabled={!teamA || !teamB} onClick={startFight}>
				Start Fight
			</Button>
		</div>
	);
};
