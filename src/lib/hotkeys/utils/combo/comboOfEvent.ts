import type { KeyCombo } from '../../types';
import { keyOfEvent } from './keyOfEvent';

export const comboOfEvent = (event: KeyboardEvent): KeyCombo | undefined => {
	const key = keyOfEvent(event);
	return key === undefined
		? undefined
		: {
				key,
				alt: event.altKey,
				ctrl: event.ctrlKey,
				meta: event.metaKey,
				shift: event.shiftKey
			};
};
