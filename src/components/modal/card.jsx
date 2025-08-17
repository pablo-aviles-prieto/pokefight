import { cn } from '@/lib/utils';

export const ModalCard = ({ className, children }) => {
	return <div className={cn('bg-white rounded-lg shadow-xl max-w-3xl w-full mx-4 z-10', className)}>{children}</div>;
};
