import { SectionWrapper } from '@/components/section-wrapper';
import { SettingsActions } from '@/features/fight/components/settings/actions';
import { Adjustments } from '@/features/fight/components/settings/adjustments';
import { useFightStore } from '@/stores/fight-store';

export const Settings = () => {
	const {
		computed: { isSelectingTeams },
	} = useFightStore();

	return (
		<SectionWrapper title='Fight Dashboard' description='Select your team and start the fight' className='space-y-8'>
			{isSelectingTeams && <Adjustments />}
			<SettingsActions />
		</SectionWrapper>
	);
};
