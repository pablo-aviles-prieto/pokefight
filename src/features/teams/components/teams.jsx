import { useState } from 'react';
import { useTeamsStore } from '../../../stores/teams-store';

export const Teams = () => {
	const { teams, addTeam, updateTeam, deleteTeam } = useTeamsStore();
	const [isAddingTeam, setIsAddingTeam] = useState(false);
	const [editingTeamId, setEditingTeamId] = useState(null);
	const [newTeamName, setNewTeamName] = useState('');
	const [editingTeamName, setEditingTeamName] = useState('');

	const handleAddTeam = () => {
		if (newTeamName.trim()) {
			addTeam({
				name: newTeamName.trim(),
				pokemons: [],
			});
			setNewTeamName('');
			setIsAddingTeam(false);
		}
	};

	const handleEditTeam = (teamId) => {
		const team = teams.find((t) => t.id === teamId);
		if (team) {
			setEditingTeamName(team.name);
			setEditingTeamId(teamId);
		}
	};

	const handleSaveEdit = () => {
		if (editingTeamName.trim() && editingTeamId) {
			updateTeam(editingTeamId, { name: editingTeamName.trim() });
			setEditingTeamId(null);
			setEditingTeamName('');
		}
	};

	const handleCancelEdit = () => {
		setEditingTeamId(null);
		setEditingTeamName('');
	};

	return (
		<div className='w-full max-w-4xl mx-auto p-6'>
			<div className='flex justify-between items-center mb-6'>
				<h1 className='text-3xl font-bold text-gray-800'>My Teams</h1>
				<button
					type='button'
					onClick={() => setIsAddingTeam(true)}
					className='bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors'
				>
					Add New Team
				</button>
			</div>

			{/* Add Team Form */}
			{isAddingTeam && (
				<div className='mb-6 p-4 bg-gray-50 rounded-lg'>
					<div className='flex gap-2'>
						<input
							type='text'
							value={newTeamName}
							onChange={(e) => setNewTeamName(e.target.value)}
							placeholder='Enter team name...'
							className='flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
							onKeyPress={(e) => e.key === 'Enter' && handleAddTeam()}
						/>
						<button
							type='button'
							onClick={handleAddTeam}
							className='bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors'
						>
							Save
						</button>
						<button
							type='button'
							onClick={() => {
								setIsAddingTeam(false);
								setNewTeamName('');
							}}
							className='bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium transition-colors'
						>
							Cancel
						</button>
					</div>
				</div>
			)}

			{/* Teams List */}
			{teams.length === 0 ? (
				<div className='text-center py-12'>
					<div className='text-gray-400 text-6xl mb-4'>🏆</div>
					<h3 className='text-xl font-semibold text-gray-600 mb-2'>No teams yet</h3>
					<p className='text-gray-500'>Create your first team to get started!</p>
				</div>
			) : (
				<div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
					{teams.map((team) => (
						<div
							key={team.id}
							className='bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow'
						>
							{editingTeamId === team.id ? (
								<div className='space-y-3'>
									<input
										type='text'
										value={editingTeamName}
										onChange={(e) => setEditingTeamName(e.target.value)}
										className='w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
										onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit()}
									/>
									<div className='flex gap-2'>
										<button
											type='button'
											onClick={handleSaveEdit}
											className='bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition-colors'
										>
											Save
										</button>
										<button
											type='button'
											onClick={handleCancelEdit}
											className='bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm transition-colors'
										>
											Cancel
										</button>
									</div>
								</div>
							) : (
								<>
									<div className='flex justify-between items-start mb-3'>
										<h3 className='text-lg font-semibold text-gray-800'>{team.name}</h3>
										<div className='flex gap-1'>
											<button
												type='button'
												onClick={() => handleEditTeam(team.id)}
												className='text-blue-500 hover:text-blue-600 p-1'
												title='Edit team'
											>
												✏️
											</button>
											<button
												type='button'
												onClick={() => deleteTeam(team.id)}
												className='text-red-500 hover:text-red-600 p-1'
												title='Delete team'
											>
												🗑️
											</button>
										</div>
									</div>
									<div className='text-sm text-gray-600'>
										{team.pokemons.length === 0 ? (
											<span className='text-gray-400'>No Pokémon added yet</span>
										) : (
											<span>{team.pokemons.length} Pokémon</span>
										)}
									</div>
								</>
							)}
						</div>
					))}
				</div>
			)}
		</div>
	);
};
