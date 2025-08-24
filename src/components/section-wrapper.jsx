import { cn } from '@/lib/utils';

export const SectionWrapper = ({ children, className, title, actions, description }) => {
	return (
		<div className={cn('w-full max-w-6xl mx-auto p-6', className)}>
			<div className='mb-6'>
				<div className='flex justify-between items-center flex-wrap gap-2'>
					<h2 className='text-3xl font-bold text-gray-800'>{title}</h2>
					{actions && actions}
				</div>
				<p className='text-gray-600'>{description}</p>
			</div>
			{children}
		</div>
	);
};
