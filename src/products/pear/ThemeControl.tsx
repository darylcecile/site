import { useSyncExternalStore } from 'react';
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control';
import { Monitor, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

const themes = [
	{ value: 'system', label: 'System theme', icon: Monitor },
	{ value: 'light', label: 'Light theme', icon: Sun },
	{ value: 'dark', label: 'Dark theme', icon: Moon },
];
const subscribe = () => () => {};

export default function ThemeControl() {
	const { theme, setTheme } = useTheme();
	const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
	return (
		<SegmentedControl className="pear-theme" aria-label="Theme" value={hydrated ? theme ?? 'system' : null} onValueChange={value => value && setTheme(value)}>
			<SegmentedControlIndicator />
			{themes.map(({ value, label, icon: Icon }) => (
				<SegmentedControlItem key={value} value={value} aria-label={label} title={label}><Icon aria-hidden="true" /></SegmentedControlItem>
			))}
		</SegmentedControl>
	);
}
