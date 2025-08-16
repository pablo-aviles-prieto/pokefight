export const ModalHeader = ({ title, handleClose }) => {
	return (
		<div className='flex items-center justify-between p-6 border-b border-gray-200'>
			<h2 className='text-xl font-semibold text-gray-900'>{title}</h2>
			<button
				type='button'
				onClick={handleClose}
				className='text-gray-400 hover:text-gray-600 transition-colors'
				aria-label='Close modal'
			>
				<svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24' aria-hidden='true'>
					<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
				</svg>
			</button>
		</div>
	);
};
