/** biome-ignore-all lint/complexity/noStaticOnlyClass: <OOP> */

class FightEngine {
	pokemonFight(pokemonA, pokemonB) {
		const first = pokemonA.speed >= pokemonB.speed ? pokemonA : pokemonB;
		const second = first === pokemonA ? pokemonB : pokemonA;

		// First attacks
		if (first.attack > second.defense) {
			return { winner: first, loser: second };
		}

		// Second attacks
		if (second.attack > first.defense) {
			return { winner: second, loser: first };
		}

		// Neither defeats, fastest wins
		return { winner: first, loser: second };
	}
}

export default new FightEngine();
