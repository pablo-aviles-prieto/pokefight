import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const Button = ({ children, className, variant = 'blue', style = 'solid', ...props }) => {
	const buttonVariants = cva(
		'disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-gray-400 px-4 py-2 rounded-lg font-medium transition-colors',
		{
			variants: {
				variant: {
					blue: 'bg-blue-500 hover:bg-blue-600 text-white',
					amber: 'bg-amber-500 hover:bg-amber-600 text-white',
					green: 'bg-green-500 hover:bg-green-600 text-white',
					gray: 'bg-gray-500 hover:bg-gray-600 text-white',
					orange: 'bg-orange-500 hover:bg-orange-600 text-white',
					cyan: 'bg-cyan-600 hover:bg-cyan-700 text-white',
					red: 'bg-red-500 hover:bg-red-600 text-white',
				},
				style: {
					solid: '',
					outlined: 'border rounded-sm bg-transparent hover:text-white py-1',
				},
			},
			compoundVariants: [
				{
					variant: 'orange',
					style: 'outlined',
					class: 'border-orange-500 text-orange-500 hover:bg-orange-500',
				},
				{
					variant: 'green',
					style: 'outlined',
					class: 'border-green-500 text-green-500 hover:bg-green-500',
				},
				{
					variant: 'cyan',
					style: 'outlined',
					class: 'border-cyan-600 text-cyan-600 hover:bg-cyan-600',
				},
				{
					variant: 'gray',
					style: 'outlined',
					class: 'border-gray-500 text-gray-500 hover:bg-gray-500',
				},
			],
		},
	);

	return (
		<button type='button' className={cn(buttonVariants({ variant, style }), className)} {...props}>
			{children}
		</button>
	);
};
