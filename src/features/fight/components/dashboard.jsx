import { SectionWrapper } from '@/components/section-wrapper';
import { useTeamsStore } from '@/stores/teams-store';

export const FightDashboard = () => {
	const { editingTeamId } = useTeamsStore();

	if (editingTeamId) return null;

	return (
		<SectionWrapper title='Fight Dashboard' description='Select your team and start the fight'>
			Fight
		</SectionWrapper>
	);
};
