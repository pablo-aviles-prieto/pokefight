import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useDebouncer } from '@/hooks/use-debouncer';
import PokemonRepository from '@/services/pokemon-repository';

export const PokemonSearchFilter = ({ search, setSearch, selectedTypes, setSelectedTypes }) => {
	const [localSearch, setLocalSearch] = useState(search);
	const debouncedSearch = useDebouncer(localSearch, 300);

	const { data: types, isLoading: typesLoading } = useQuery(PokemonRepository.getPokemonTypesQueryOptions());

	// Update parent search when debounced value changes
	useEffect(() => {
		setSearch(debouncedSearch);
	}, [debouncedSearch, setSearch]);

	const handleTypeToggle = (typeId) => {
		setSelectedTypes((prev) => (prev.includes(typeId) ? prev.filter((id) => id !== typeId) : [...prev, typeId]));
	};

	const clearFilters = () => {
		setLocalSearch('');
		setSelectedTypes([]);
	};

	return (
		<div className='mb-6 space-y-4'>
			{/* Search Input */}
			<div>
				<label htmlFor='pokemon-search' className='block text-sm font-medium text-gray-700 mb-2'>
					Search Pokémon
				</label>
				<input
					id='pokemon-search'
					type='text'
					placeholder='Search by name...'
					value={localSearch}
					onChange={(e) => setLocalSearch(e.target.value)}
					className='w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
				/>
			</div>

			{/* Type Filter */}
			<div>
				<label htmlFor='type-filter' className='block text-sm font-medium text-gray-700 mb-2'>
					Filter by Type
				</label>
				{typesLoading ? (
					<div id='type-filter' className='flex flex-wrap gap-2'>
						{Array.from({ length: 6 }, (_, i) => (
							<div
								// biome-ignore lint/suspicious/noArrayIndexKey: <Indexing skeletons>
								key={`type-skeleton-${i}`}
								className='h-8 w-16 bg-gray-200 rounded animate-pulse'
							/>
						))}
					</div>
				) : (
					<div className='flex flex-wrap gap-2'>
						{types?.map((type) => (
							<button
								type='button'
								key={type}
								onClick={() => handleTypeToggle(type)}
								className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
									selectedTypes.includes(type)
										? 'bg-blue-500 text-white'
										: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
								}`}
							>
								{type.charAt(0).toUpperCase() + type.slice(1)}
							</button>
						))}
					</div>
				)}
			</div>

			{/* Clear Filters Button */}
			{(localSearch || selectedTypes.length > 0) && (
				<div>
					<button
						type='button'
						onClick={clearFilters}
						className='border-gray-300 border px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors'
					>
						Clear all filters
					</button>
				</div>
			)}

			{/* Active Filters Display */}
			{(localSearch || selectedTypes.length > 0) && (
				<div className='flex flex-wrap gap-2 items-center'>
					<span className='text-sm text-gray-600'>Active filters:</span>
					{localSearch && (
						<span className='px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded'>Search: "{localSearch}"</span>
					)}
					{selectedTypes.length > 0 && (
						<span className='px-2 py-1 bg-green-100 text-green-800 text-sm rounded'>
							Type{selectedTypes.length > 1 ? 's' : ''}:{' '}
							{selectedTypes.map((type) => type.charAt(0).toUpperCase() + type.slice(1)).join(' · ')}
						</span>
					)}
				</div>
			)}
		</div>
	);
};
