const DURATION = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/i;

const SECONDS_PER_UNIT = [3600, 60, 1];

const toSeconds = (parts: readonly (string | undefined)[]): number =>
	parts.reduce<number>(
		(total, part, index) => total + Number(part ?? 0) * SECONDS_PER_UNIT[index],
		0
	);

export const parseStartSeconds = (value: string | null): number | undefined => {
	const parts = value === null ? null : DURATION.exec(value)?.slice(1);
	const seconds = parts ? toSeconds(parts) : 0;
	return seconds > 0 ? seconds : undefined;
};
