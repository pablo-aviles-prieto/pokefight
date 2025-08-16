export const ModalBackdrop = ({ handleClose }) => {
	return (
		<button type='button' className='absolute inset-0 bg-black/50' onClick={handleClose} aria-label='Close modal'>
			<span className='sr-only'>Close modal</span>
		</button>
	);
};
