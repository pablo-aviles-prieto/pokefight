import { useState } from 'react';
import { SectionWrapper } from '@/components/section-wrapper';
import { TeamCard } from '@/features/teams/components/card/team-card';
import { TeamForm } from '@/features/teams/components/team-form';
import { TeamsEmptyState } from '@/features/teams/components/teams-empty-state';
import { useTeamsStore } from '@/stores/teams-store';

export const Teams = () => {
	const { teams, createTeam } = useTeamsStore();
	const [isAddingTeam, setIsAddingTeam] = useState(false);

	const handleAddTeam = () => {
		setIsAddingTeam(true);
	};

	const handleCancelAdd = () => {
		setIsAddingTeam(false);
	};

	return (
		<SectionWrapper
			title='My Teams'
			description='Manage your teams and their Pokémon'
			actions={
				<button
					type='button'
					onClick={handleAddTeam}
					className='bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors'
				>
					Add New Team
				</button>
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
