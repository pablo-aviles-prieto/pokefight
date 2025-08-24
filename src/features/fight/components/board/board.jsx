import { useEffect } from 'react';
import { Modal } from '@/components/modal/modal';
import FightEngine from '@/engine/fight-engine';
import { FightLogs } from '@/features/fight/components/board/logs';
import { ManualControls } from '@/features/fight/components/board/manual-controls';
import { FightRound } from '@/features/fight/components/board/round';
import { FightingTeams } from '@/features/fight/components/board/teams';
import { FightWinner } from '@/features/fight/components/board/winner';
import { useFightStore } from '@/stores/fight-store';

export const FightBoard = () => {
	const {
		resetFight,
		getCurrentFighters,
		nextRound,
		settings,
		computed: { isFighting, isFinished },
	} = useFightStore();
	const { mode, timeBetweenRounds } = settings;

	useEffect(() => {
		if (!isFighting || isFinished || mode === 'manual') return;

		let timeout;

		const runRound = () => {
			const fighters = getCurrentFighters();
			const { pokemonA: fightingPokemonA, pokemonB: fightingPokemonB } = fighters;

			if (!fightingPokemonA || !fightingPokemonB) return;

			const { winner, loser } = FightEngine.pokemonFight(fightingPokemonA, fightingPokemonB);
			nextRound(winner, loser, winner.id === fightingPokemonA.id ? 'TeamA' : 'TeamB');

			timeout = setTimeout(() => {
				runRound();
			}, timeBetweenRounds);
		};

		// Execute the first round waiting the time between rounds
		timeout = setTimeout(() => {
			runRound();
		}, timeBetweenRounds);

		return () => clearTimeout(timeout);
	}, [isFighting, isFinished, getCurrentFighters, nextRound, mode, timeBetweenRounds]);

	return (
		<Modal
			isOpen={isFighting || isFinished}
			onClose={resetFight}
			title='Fight Board'
			closeMessage='Are you sure you want to leave the fight? You will lose all your progress.'
			className='overflow-y-auto max-h-[90vh]'
		>
			<section className='space-y-4'>
				<FightWinner />
				<FightRound />
				{mode === 'manual' && <ManualControls />}
				<div className='space-y-8'>
					<FightingTeams />
					<FightLogs />
				</div>
			</section>
		</Modal>
	);
};
