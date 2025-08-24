import { useId, useState } from 'react';
import { Button } from '@/components/button';

export const TeamForm = ({ onAdd, onCancel }) => {
	const teamNameId = useId();
	const [teamName, setTeamName] = useState('');

	const handleSubmit = () => {
		if (teamName.trim()) {
			onAdd(teamName.trim());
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
			<div className='flex gap-2 flex-wrap'>
				<input
					id={teamNameId}
					type='text'
					value={teamName}
					onChange={(e) => setTeamName(e.target.value)}
					placeholder='Enter team name...'
					className='flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500'
					onKeyDown={handleKeyDown}
				/>
				<Button onClick={handleSubmit} variant='green'>
					Save
				</Button>
				<Button onClick={handleCancel} variant='gray'>
					Cancel
				</Button>
			</div>
		</div>
	);
};
