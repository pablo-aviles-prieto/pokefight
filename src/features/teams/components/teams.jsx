import { useState } from 'react';
import { Button } from '@/components/button';
import { SectionWrapper } from '@/components/section-wrapper';
import { TeamCard } from '@/features/teams/components/card/team-card';
import { TeamForm } from '@/features/teams/components/team-form';
import { TeamsEmptyState } from '@/features/teams/components/teams-empty-state';
import { useFightStore } from '@/stores/fight-store';
import { useTeamsStore } from '@/stores/teams-store';

export const Teams = () => {
	const { teams, createTeam } = useTeamsStore();
	const [isAddingTeam, setIsAddingTeam] = useState(false);
	const {
		computed: { isSelectingTeams: isSelectingFightingTeams },
	} = useFightStore();

	const handleAddTeam = () => {
		setIsAddingTeam(true);
	};

	const handleCancelAdd = () => {
		setIsAddingTeam(false);
	};

	return (
		<SectionWrapper
			title='My Teams'
			description={
				isSelectingFightingTeams ? 'Select your teams to start the fight' : 'Manage your teams and their Pokémon'
			}
			actions={
				<Button disabled={isSelectingFightingTeams} variant='blue' onClick={handleAddTeam}>
					Add New Team
				</Button>
			}
		>
			{/* Add Team Form */}
			{isAddingTeam && (
				<TeamForm
					onAdd={(teamName) => {
						createTeam({ name: teamName });
						setIsAddingTeam(false);
					}}
					onCancel={handleCancelAdd}
				/>
			)}

			{/* Teams List */}
			{teams.length === 0 ? (
				<TeamsEmptyState />
			) : (
				<div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
					{teams.map((team) => (
						<TeamCard key={team.id} team={team} />
					))}
				</div>
			)}
		</SectionWrapper>
	);
};
