export const TeamsHeader = ({ onAddTeam }) => {
	return (
		<div className='flex justify-between items-center mb-6'>
			<h1 className='text-3xl font-bold text-gray-800'>My Teams</h1>
			<button
				type='button'
				onClick={onAddTeam}
				className='bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-medium transition-colors'
			>
				Add New Team
			</button>
		</div>
	);
};
