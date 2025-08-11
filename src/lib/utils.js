import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
	return twMerge(clsx(inputs));
}

/**
 * Checks if a pokemon is different from its published version
 * @param {Object|null} pokemon - Current pokemon
 * @param {Object|null} publishedPokemon - Published pokemon from snapshot
 * @returns {boolean} - True if pokemon is different from published version
 */
export function isPokemonDrafted(pokemon, publishedPokemon) {
	// If one exists and the other doesn't, they're different
	if (!!pokemon !== !!publishedPokemon) {
		return true;
	}

	// If both exist, compare their IDs
	if (pokemon && publishedPokemon) {
		return pokemon.id !== publishedPokemon.id;
	}

	// If neither exists, they're the same (both null/undefined)
	return false;
}
