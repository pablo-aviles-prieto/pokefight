import { useEffect } from 'react';
import { Modal } from '@/components/modal/modal';
import FightEngine from '@/engine/fight-engine';
import { FightLogs } from '@/features/fight/components/board/logs';
import { FightRound } from '@/features/fight/components/board/round';
import { FightingTeams } from '@/features/fight/components/board/teams';
import { FightWinner } from '@/features/fight/components/board/winner';
import { useFightStore } from '@/stores/fight-store';

const WAIT_TIME_BETWEEN_ROUNDS = 1000;

export const FightBoard = () => {
	const {
		resetFight,
		getCurrentFighters,
		nextRound,
		computed: { isFighting, isFinished },
	} = useFightStore();

	useEffect(() => {
		if (!isFighting || isFinished) return;

		let timeout;

		function runRound() {
			const fighters = getCurrentFighters();
			if (!fighters) return;

			const { pokemonA, pokemonB } = fighters;
			const { winner, loser } = FightEngine.pokemonFight(pokemonA, pokemonB);
			nextRound(winner, loser, winner.id === pokemonA.id ? 'TeamA' : 'TeamB');

			timeout = setTimeout(() => {
				runRound();
			}, WAIT_TIME_BETWEEN_ROUNDS);
		}

		runRound();

		return () => clearTimeout(timeout);
	}, [isFighting, isFinished, getCurrentFighters, nextRound]);

	return (
		<Modal
			isOpen={isFighting || isFinished}
			onClose={resetFight}
			title='Fight Board'
			closeMessage='Are you sure you want to leave the fight? You will lose all your progress.'
		>
			<section className='space-y-4'>
				<FightWinner />
				<FightRound />
				<div className='space-y-8'>
					<FightingTeams />
					<FightLogs />
				</div>
			</section>
		</Modal>
	);
};
