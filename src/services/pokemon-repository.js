import { infiniteQueryOptions, QueryClient, queryOptions } from '@tanstack/react-query';

class PokemonRepository {
	constructor() {
		this.endpoint = import.meta.env.VITE_POKEMON_API_ENDPOINT;
		this.queryClient = new QueryClient();

		if (!this.endpoint) {
			throw new Error('Missing VITE_POKEMON_API_ENDPOINT in environment variables');
		}
	}

	async fetchPokemonDetails(url) {
		const response = await fetch(url);
		if (!response.ok) throw new Error('Failed to fetch Pokémon details');

		const detail = await response.json();

		// stats is a array of objects, we need to convert it to an object with the stat name as the key and the base stat as the value
		const stats = {};
		detail.stats.forEach((statObj) => {
			stats[statObj.stat.name] = statObj.base_stat;
		});

		return {
			id: detail.id,
			name: detail.name,
			types: detail.types.map((type) => type.type.name),
			sprite: detail.sprites.front_default,
			stats: {
				attack: stats.attack || 0,
				defense: stats.defense || 0,
				speed: stats.speed || 0,
			},
		};
	}

	async fetchPokemonList(limit = 20, offset = 0) {
		const response = await fetch(`${this.endpoint}/pokemon?limit=${limit}&offset=${offset}`);
		if (!response.ok) throw new Error('Failed to fetch Pokémon list');

		return response.json();
	}

	async fetchPokemonsByType(type) {
		const res = await fetch(`${this.endpoint}/type/${type}`);
		if (!res.ok) throw new Error('Failed to fetch Pokémon by type');

		const data = await res.json();
		return data.pokemon.map(({ pokemon }) => pokemon);
	}

	async fetchAllPokemonTypes() {
		const res = await fetch(`${this.endpoint}/type`);
		if (!res.ok) throw new Error('Failed to fetch Pokémon types');

		const data = await res.json();
		return data.results.map((type) => type.name);
	}

	async getPokemonsList({ pageParam = 0, limit = 20 } = {}) {
		const offset = pageParam * limit;
		const list = await this.fetchPokemonList(limit, offset);

		return {
			pokemons: list.results,
			nextPage: list.next ? pageParam + 1 : undefined,
			hasNextPage: !!list.next,
		};
	}

	getPokemonsListQueryOptions({ limit = 20, enabled = true }) {
		return infiniteQueryOptions({
			queryKey: ['pokemon', 'list', limit],
			queryFn: ({ pageParam = 0 }) => this.getPokemonsList({ pageParam, limit }),
			getNextPageParam: ({ hasNextPage, nextPage }) => (hasNextPage ? nextPage : undefined),
			initialPageParam: 0,
			enabled,
		});
	}

	getPokemonTypesQueryOptions() {
		return queryOptions({
			queryKey: ['pokemon', 'types'],
			queryFn: () => this.fetchAllPokemonTypes(),
			staleTime: Infinity,
		});
	}

	getPokemonDetailsQueryOptions(pokemonUrl) {
		return queryOptions({
			queryKey: ['pokemon', 'details', pokemonUrl],
			queryFn: () => this.fetchPokemonDetails(pokemonUrl),
			enabled: !!pokemonUrl,
		});
	}

	getTotalPokemonNumberQueryOptions(enabled = true) {
		return queryOptions({
			queryKey: ['total-pokemon-number'],
			queryFn: () => this.fetchPokemonList(1, 0),
			enabled: enabled,
		});
	}

	getPokemonsByTypeQueryOptions(type) {
		return queryOptions({
			queryKey: ['pokemon', 'type', type],
			queryFn: () => this.fetchPokemonsByType(type),
			enabled: !!type,
		});
	}
}

export default new PokemonRepository();
