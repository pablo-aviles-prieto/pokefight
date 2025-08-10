import { useState } from 'react';
import { TeamCard } from '@/features/teams/components/team-card';
import { TeamForm } from '@/features/teams/components/team-form';
import { TeamsEmptyState } from '@/features/teams/components/teams-empty-state';
import { TeamsHeader } from '@/features/teams/components/teams-header';
import { useTeamsStore } from '@/stores/teams-store';

export const Teams = () => {
	const { teams, createTeam, updateTeam, deleteTeam } = useTeamsStore();
	const [isAddingTeam, setIsAddingTeam] = useState(false);

	const handleAddTeam = () => {
		setIsAddingTeam(true);
	};

	const handleCancelAdd = () => {
		setIsAddingTeam(false);
	};

	return (
		<div className='w-full max-w-6xl mx-auto p-6'>
			<TeamsHeader onAddTeam={handleAddTeam} />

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
						<TeamCard key={team.id} team={team} onUpdate={updateTeam} onDelete={deleteTeam} />
					))}
				</div>
			)}
		</div>
	);
};
