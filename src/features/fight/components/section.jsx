import { FightBoard } from '@/features/fight/components/board/board';
import { FightSettingActions } from '@/features/fight/components/setting-actions';
import { useTeamsStore } from '@/stores/teams-store';

export const FightSection = () => {
	const { editingTeamId, teams } = useTeamsStore();

	const fightableTeamsCount = teams.filter((team) => team.pokemons.length === 6 && !team.isDraft).length;
	const hasEnoughFightableTeams = fightableTeamsCount >= 2;

	if (editingTeamId || !hasEnoughFightableTeams) return null;

	return (
		<>
			<FightSettingActions />
			<FightBoard />
		</>
	);
};
