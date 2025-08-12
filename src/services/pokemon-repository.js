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

	async fetchPokemonList(limit = 20, offset = 0) {
		const response = await fetch(`${this.endpoint}/pokemon?limit=${limit}&offset=${offset}`);
		if (!response.ok) throw new Error('Failed to fetch Pokémon list');

		return response.json();
	}

	async fetchPokemonByType(type) {
		const res = await fetch(`${this.endpoint}/type/${type}`);
		if (!res.ok) throw new Error('Failed to fetch Pokémon by type');

		const data = await res.json();

		return Promise.all(data.pokemon.map(({ pokemon }) => this.fetchPokemonDetails(pokemon.url)));
	}

	async getPokemonsByTypes(types) {
		if (types.length === 0) return [];

		const resultsPerType = await Promise.all(types.map((type) => this.fetchPokemonByType(type)));

		const [firstList, ...restLists] = resultsPerType;
		const intersection = firstList.filter((pokemonCandidate) =>
			restLists.every((list) => list.some((pokemon) => pokemon.id === pokemonCandidate.id)),
		);

		return intersection;
	}

	async fetchAllPokemonTypes() {
		const res = await fetch(`${this.endpoint}/type`);
		if (!res.ok) throw new Error('Failed to fetch Pokémon types');

		const data = await res.json();
		return data.results.map((type) => type.name);
	}

	async getPokemonByName(name) {
		try {
			const pokemon = await this.fetchPokemonDetails(`${this.endpoint}/pokemon/${name}`);

			return {
				pokemons: [pokemon],
				nextPage: undefined,
				hasNextPage: false,
			};
		} catch {
			console.error('No pokemon found for:', name);
			return {
				pokemons: [],
				nextPage: undefined,
				hasNextPage: false,
			};
		}
	}

	async getPokemonsList({ pageParam = 0, limit = 20 } = {}) {
		const offset = pageParam * limit;
		const list = await this.fetchPokemonList(limit, offset);
		const pokemonDetails = await Promise.all(list.results.map((pokemon) => this.fetchPokemonDetails(pokemon.url)));

		return {
			pokemons: pokemonDetails,
			nextPage: list.next ? pageParam + 1 : undefined,
			hasNextPage: !!list.next,
		};
	}

	async getPokemons({ pageParam = 0, limit = 20, searchWord = '', types = [] } = {}) {
		// Types case
		if (types.length > 0) {
			const pokemons = await this.getPokemonsByTypes(types);

			// searchWord and types case
			if (searchWord) {
				return {
					pokemons: pokemons.filter((pokemon) => pokemon.name.toLowerCase().includes(searchWord.toLowerCase())),
					nextPage: undefined,
					hasNextPage: false,
				};
			} else {
				return {
					pokemons: pokemons,
					nextPage: undefined,
					hasNextPage: false,
				};
			}
		}

		// SearchWord case
		if (searchWord) {
			return this.getPokemonByName(searchWord);
		}

		// Default case
		return this.getPokemonsList({ pageParam, limit });
	}

	getPokemonsQueryOptions({ searchWord = '', types = [], limit = 20 }) {
		return infiniteQueryOptions({
			queryKey: ['pokemons', searchWord, ...types, limit],
			queryFn: ({ pageParam = 0 }) => this.getPokemons({ pageParam, limit, searchWord, types }),
			getNextPageParam: ({ hasNextPage, nextPage }) => (hasNextPage ? nextPage : undefined),
			initialPageParam: 0,
			retry: () => {
				// If this is the "search by name" case, don't retry
				if (searchWord && types.length === 0) return false;
				return true;
			},
		});
	}

	getPokemonTypesQueryOptions() {
		return queryOptions({
			queryKey: ['pokemonTypes'],
			queryFn: () => this.fetchAllPokemonTypes(),
			staleTime: Infinity,
		});
	}
}

export default new PokemonRepository();
