import { infiniteQueryOptions, QueryClient } from '@tanstack/react-query';

class PokemonRepository {
	constructor() {
		this.endpoint = import.meta.env.VITE_POKEMON_API_ENDPOINT;
		this.queryClient = new QueryClient();

		if (!this.endpoint) {
			throw new Error('Missing VITE_POKEMON_API_ENDPOINT in environment variables');
		}
	}

	async fetchPokemonList(limit = 20, offset = 0) {
		const response = await fetch(`${this.endpoint}/pokemon?limit=${limit}&offset=${offset}`);
		if (!response.ok) throw new Error('Failed to fetch Pokémon list');

		return response.json();
	}

	async fetchPokemonDetails(url) {
		const response = await fetch(url);
		if (!response.ok) throw new Error('Failed to fetch Pokémon details');

		const detail = await response.json();

		// Extract stats from the stats array
		const stats = {};
		detail.stats.forEach((statObj) => {
			stats[statObj.stat.name] = statObj.base_stat;
		});

		return {
			id: detail.id,
			name: detail.name,
			types: detail.types.map((type) => type.type.name),
			sprite: detail.sprites.front_default,
			height: detail.height,
			weight: detail.weight,
			stats: {
				hp: stats.hp || 0,
				attack: stats.attack || 0,
				defense: stats.defense || 0,
				specialAttack: stats['special-attack'] || 0,
				specialDefense: stats['special-defense'] || 0,
				speed: stats.speed || 0,
			},
		};
	}

	async getPokemons({ pageParam = 0, limit = 20 } = {}) {
		const offset = pageParam * limit;

		const list = await this.fetchPokemonList(limit, offset);

		const pokemonDetails = await Promise.all(list.results.map((pokemon) => this.fetchPokemonDetails(pokemon.url)));

		return {
			pokemon: pokemonDetails,
			nextPage: list.next ? pageParam + 1 : undefined,
			hasNextPage: !!list.next,
		};
	}

	getPokemonsQueryOptions({ limit = 20 }) {
		return infiniteQueryOptions({
			queryKey: ['pokemons', limit],
			queryFn: ({ pageParam = 0 }) => this.getPokemons({ pageParam, limit }),
			getNextPageParam: ({ hasNextPage, nextPage }) => (hasNextPage ? nextPage : undefined),
			initialPageParam: 0,
		});
	}
}

export default new PokemonRepository();
