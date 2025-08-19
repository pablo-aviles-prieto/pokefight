import FightEngine from '../fight-engine.js';

describe('FightEngine', () => {
	describe('pokemonFight', () => {
		it('should return the faster pokemon as winner when attack vs defense is equal', () => {
			const pokemonA = {
				name: 'Pikachu',
				stats: { speed: 90, attack: 50, defense: 40 },
			};
			const pokemonB = {
				name: 'Charmander',
				stats: { speed: 65, attack: 40, defense: 50 },
			};

			const result = FightEngine.pokemonFight(pokemonA, pokemonB);

			expect(result.winner).toBe(pokemonA);
			expect(result.loser).toBe(pokemonB);
		});

		it('should return pokemon with higher attack as winner when it exceeds opponent defense', () => {
			const pokemonA = {
				name: 'Pikachu',
				stats: { speed: 90, attack: 55, defense: 40 },
			};
			const pokemonB = {
				name: 'Charmander',
				stats: { speed: 65, attack: 60, defense: 43 },
			};

			const result = FightEngine.pokemonFight(pokemonA, pokemonB);

			expect(result.winner).toBe(pokemonA);
			expect(result.loser).toBe(pokemonB);
		});

		it('should return faster pokemon as winner when neither can defeat the other', () => {
			const pokemonA = {
				name: 'Pikachu',
				stats: { speed: 90, attack: 30, defense: 60 },
			};
			const pokemonB = {
				name: 'Charmander',
				stats: { speed: 65, attack: 25, defense: 55 },
			};

			const result = FightEngine.pokemonFight(pokemonA, pokemonB);

			expect(result.winner).toBe(pokemonA);
			expect(result.loser).toBe(pokemonB);
		});

		it('should return second pokemon as winner when first pokemon attack is less than second pokemon defense', () => {
			const pokemonA = {
				name: 'Pikachu',
				stats: { speed: 90, attack: 30, defense: 60 },
			};
			const pokemonB = {
				name: 'Charmander',
				stats: { speed: 65, attack: 90, defense: 55 },
			};

			const result = FightEngine.pokemonFight(pokemonA, pokemonB);

			expect(result.winner).toBe(pokemonB);
			expect(result.loser).toBe(pokemonA);
		});
	});
});
