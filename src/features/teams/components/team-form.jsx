import { useState } from 'react';

export const TeamForm = ({ onAdd, onCancel }) => {
	const [teamName, setTeamName] = useState('');

	const handleSubmit = () => {
		if (teamName.trim()) {
			onAdd({
				name: teamName.trim(),
				pokemons: [],
			});
			setTeamName('');
		}
	};

	const handleCancel = () => {
		setTeamName('');
		onCancel();
	};

	const handleKeyDown = (e) => {
		if (e.key === 'Enter') {
			handleSubmit();
		} else if (e.key === 'Escape') {
			handleCancel();
		}
	};

	return (
		<div className='mb-6 p-4 bg-gray-50 rounded-lg'>
			<div className='flex gap-2'>
				<input
					type='text'
					value={teamName}
					onChange={(e) => setTeamName(e.target.value)}
					placeholder='Enter team name...'
					className='flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
					onKeyDown={handleKeyDown}
				/>
				<button
					type='button'
					onClick={handleSubmit}
					className='bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-medium transition-colors'
				>
					Save
				</button>
				<button
					type='button'
					onClick={handleCancel}
					className='bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg font-medium transition-colors'
				>
					Cancel
				</button>
			</div>
		</div>
	);
};
