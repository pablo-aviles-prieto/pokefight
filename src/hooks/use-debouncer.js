import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Custom hook that returns a debounced value
 * @param {any} value - The value to debounce
 * @param {number} delay - The delay in milliseconds
 * @returns {any} The debounced value
 *
 * @example
 * // Debounce a search input
 * const [searchTerm, setSearchTerm] = useState('');
 * const debouncedSearchTerm = useDebouncer(searchTerm, 300);
 *
 * useEffect(() => {
 *   // This will only run after the user stops typing for 300ms
 *   searchAPI(debouncedSearchTerm);
 * }, [debouncedSearchTerm]);
 */
export const useDebouncer = (value, delay = 500) => {
	const [debouncedValue, setDebouncedValue] = useState(value);

	useEffect(() => {
		const timeoutId = setTimeout(() => {
			setDebouncedValue(value);
		}, delay);

		return () => clearTimeout(timeoutId);
	}, [value, delay]);

	return debouncedValue;
};

/**
 * Custom hook that returns a debounced callback function
 * @param {Function} callback - The function to debounce
 * @param {number} delay - The delay in milliseconds
 * @returns {Function} A debounced version of the callback
 *
 * @example
 * // Debounce a save function
 * const saveData = useDebouncedCallback((data) => {
 *   api.save(data);
 * }, 1000);
 *
 * // Call it multiple times, only the last call will execute after 1 second
 * saveData(formData);
 */
export const useDebouncedCallback = (callback, delay = 500) => {
	const timeoutRef = useRef(null);

	const debouncedCallback = useCallback(
		(...args) => {
			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current);
			}

			timeoutRef.current = setTimeout(() => {
				callback(...args);
			}, delay);
		},
		[callback, delay],
	);

	return debouncedCallback;
};
