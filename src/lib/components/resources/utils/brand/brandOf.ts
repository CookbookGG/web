export type Brand = 'discord' | 'patreon';

const brandHosts: Readonly<Record<Brand, readonly string[]>> = {
	discord: ['discord.gg', 'discord.com'],
	patreon: ['patreon.com']
};

const matchesHost = (host: string, domain: string): boolean =>
	host === domain || host.endsWith(`.${domain}`);

export const brandOf = (host: string): Brand | undefined =>
	(Object.keys(brandHosts) as Brand[]).find((brand) =>
		brandHosts[brand].some((domain) => matchesHost(host, domain))
	);
