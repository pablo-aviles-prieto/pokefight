import { fireEvent, render, screen } from '@testing-library/react';
import { Button } from '@/components/button';

describe('Button', () => {
	it('should render button with default props', () => {
		render(<Button>Click me</Button>);

		const button = screen.getByRole('button', { name: 'Click me' });
		expect(button).toBeInTheDocument();
		expect(button).toHaveClass('bg-blue-500');
	});

	it('should render button with different variants', () => {
		const { rerender } = render(<Button variant='red'>Red Button</Button>);

		let button = screen.getByRole('button', { name: 'Red Button' });
		expect(button).toHaveClass('bg-red-500');

		rerender(<Button variant='green'>Green Button</Button>);
		button = screen.getByRole('button', { name: 'Green Button' });
		expect(button).toHaveClass('bg-green-500');
	});

	it('should render outlined style button', () => {
		render(
			<Button variant='orange' style='outlined'>
				Outlined Button
			</Button>,
		);

		const button = screen.getByRole('button', { name: 'Outlined Button' });
		expect(button).toHaveClass('border-orange-500', 'text-orange-500');
	});

	it('should apply custom className', () => {
		render(<Button className='custom-class'>Custom Button</Button>);

		const button = screen.getByRole('button', { name: 'Custom Button' });
		expect(button).toHaveClass('custom-class');
	});

	it('should handle click events', () => {
		const handleClick = jest.fn();
		render(<Button onClick={handleClick}>Clickable Button</Button>);

		const button = screen.getByRole('button', { name: 'Clickable Button' });
		fireEvent.click(button);

		expect(handleClick).toHaveBeenCalledTimes(1);
	});

	it('should be disabled when disabled prop is true', () => {
		render(<Button disabled>Disabled Button</Button>);

		const button = screen.getByRole('button', { name: 'Disabled Button' });
		expect(button).toBeDisabled();
		expect(button).toHaveClass('disabled:opacity-50');
	});

	it('should render children correctly', () => {
		render(
			<Button>
				<span>Complex</span> Content
			</Button>,
		);

		const button = screen.getByRole('button');
		expect(button).toHaveTextContent('Complex Content');
	});

	it('should have correct type attribute', () => {
		render(<Button type='submit'>Submit Button</Button>);

		const button = screen.getByRole('button', { name: 'Submit Button' });
		expect(button).toHaveAttribute('type', 'submit');
	});
});
