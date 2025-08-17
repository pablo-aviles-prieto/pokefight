/** biome-ignore-all lint/complexity/noStaticOnlyClass: <OOP> */

class FightEngine {
	pokemonFight(pokemonA, pokemonB) {
		const first = pokemonA?.stats?.speed >= pokemonB?.stats?.speed ? pokemonA : pokemonB;
		const second = first === pokemonA ? pokemonB : pokemonA;
		console.log('first', first);
		console.log('second', second);
		// First attacks
		if (first?.stats?.attack > second?.stats?.defense) {
			return { winner: first, loser: second };
		}

		// Second attacks
		if (second?.stats?.attack > first?.stats?.defense) {
			return { winner: second, loser: first };
		}

		// Neither defeats, fastest wins
		return { winner: first, loser: second };
	}
}

export default new FightEngine();
