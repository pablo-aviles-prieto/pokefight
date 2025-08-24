import { useId } from 'react';
import { useFightStore } from '@/stores/fight-store';

export const Adjustments = () => {
	return (
		<div className='space-y-4'>
			<FightModeToggle />
			<RoundTimeInput />
		</div>
	);
};

function RoundTimeInput() {
	const { settings, setSettings } = useFightStore();
	const timeBetweenRoundsId = useId();

	const handleRoundTimeChange = (e) => {
		const value = Number.parseFloat(e.target.value);
		const timeBetweenRounds = Math.max(1, Math.min(10, value));
		setSettings({ timeBetweenRounds: timeBetweenRounds * 1000 });
	};

	if (settings.mode === 'manual') return null;

	return (
		<div className='flex flex-col gap-1'>
			<label className='font-medium' htmlFor={timeBetweenRoundsId}>
				Time between rounds (in seconds) (min: 1, max: 10)
			</label>
			<div className='relative w-[125px]'>
				<input
					id={timeBetweenRoundsId}
					type='number'
					step={1}
					min={1}
					max={10}
					value={settings.timeBetweenRounds / 1000}
					onChange={handleRoundTimeChange}
					className='w-full px-3 py-2 pr-18 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
				/>
				<span className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 text-sm'>seconds</span>
			</div>
		</div>
	);
}

function FightModeToggle() {
	const { settings, setSettings } = useFightStore();
	const modeId = useId();

	const handleModeChange = () => {
		const newMode = settings.mode === 'automatic' ? 'manual' : 'automatic';
		setSettings({ mode: newMode });
	};

	return (
		<div className='flex flex-col gap-1'>
			<span className='font-medium'>Fight Mode</span>
			<label htmlFor={modeId} className='inline-flex items-center cursor-pointer'>
				<input
					id={modeId}
					type='checkbox'
					checked={settings.mode === 'automatic'}
					onChange={handleModeChange}
					className='sr-only peer'
				/>
				<div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600" />
				<span className='ms-3 text-sm font-medium text-gray-900'>
					{settings.mode === 'automatic' ? 'Automatic' : 'Manual'}
				</span>
			</label>
		</div>
	);
}
