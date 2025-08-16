import { Button } from '@/components/button';
import { SectionWrapper } from '@/components/section-wrapper';
import { useFightStore } from '@/stores/fight-store';
import { useTeamsStore } from '@/stores/teams-store';

export const FightDashboard = () => {
	const { editingTeamId } = useTeamsStore();
	const {
		startFight,
		resetFight,
		teamA,
		teamB,
		startSelectingTeams,
		computed: { isSelectingTeams: isSelectingFightingTeams },
	} = useFightStore();

	if (editingTeamId) return null;

	return (
		<SectionWrapper title='Fight Dashboard' description='Select your team and start the fight'>
			<div className='flex items-center gap-8'>
				{isSelectingFightingTeams ? (
					<Button variant='red' onClick={resetFight}>
						Cancel Team Selection
					</Button>
				) : (
					<Button variant='amber' disabled={teamA && teamB} onClick={startSelectingTeams}>
						Select Teams
					</Button>
				)}
				<Button variant='blue' disabled={!teamA || !teamB} onClick={startFight}>
					Start Fight
				</Button>
			</div>
		</SectionWrapper>
	);
};
