import { FightBoard } from '@/features/fight/components/board';
import { FightSettingActions } from '@/features/fight/components/setting-actions';
import { useTeamsStore } from '@/stores/teams-store';

export const FightSection = () => {
	const { editingTeamId } = useTeamsStore();

	if (editingTeamId) return null;

	return (
		<>
			<FightSettingActions />
			<FightBoard />
		</>
	);
};
