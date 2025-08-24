import { useCallback, useEffect } from 'react';
import { ModalBackdrop } from '@/components/modal/backdrop';
import { ModalCard } from '@/components/modal/card';
import { ModalHeader } from '@/components/modal/header';

export const Modal = ({
	isOpen,
	onClose,
	children,
	closeMessage = 'Are you sure you want to close this modal?',
	closeConfirmation = true,
	title = 'Modal',
	className,
}) => {
	const handleClose = useCallback(() => {
		const shouldClose = closeConfirmation ? window.confirm(closeMessage) : true;
		if (shouldClose) {
			onClose();
		}
	}, [closeConfirmation, onClose, closeMessage]);

	useEffect(() => {
		const handleEscapeKey = (e) => {
			if (e.key === 'Escape' && isOpen) {
				handleClose();
			}
		};

		if (isOpen) {
			document.addEventListener('keydown', handleEscapeKey);
			document.body.style.overflow = 'hidden';
		}

		return () => {
			document.removeEventListener('keydown', handleEscapeKey);
			document.body.style.overflow = 'unset';
		};
	}, [isOpen, handleClose]);

	if (!isOpen) return null;

	return (
		<div className='fixed inset-0 z-40 flex items-center justify-center'>
			<ModalBackdrop handleClose={handleClose} />
			<ModalCard className={className}>
				<ModalHeader title={title} handleClose={handleClose} />
				<section className='p-6'>{children}</section>
			</ModalCard>
		</div>
	);
};
