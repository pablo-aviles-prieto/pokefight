import { FightBoard } from '@/features/fight/components/board/board';
import { Settings } from '@/features/fight/components/settings/settings';
import { useTeamsStore } from '@/stores/teams-store';

export const FightSection = () => {
	const { editingTeamId, teams } = useTeamsStore();

	const fightableTeamsCount = teams.filter((team) => team.pokemons.length === 6 && !team.isDraft).length;
	const hasEnoughFightableTeams = fightableTeamsCount >= 2;

	if (editingTeamId || !hasEnoughFightableTeams) return null;

	return (
		<>
			<Settings />
			<FightBoard />
		</>
	);
};
