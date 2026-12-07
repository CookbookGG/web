export const collectImporters = <T extends { importers: Set<T> }>(
	mod: T,
	seen: readonly T[] = []
): T[] =>
	seen.includes(mod)
		? [...seen]
		: [...mod.importers].reduce(
				(collected, importer) => collectImporters(importer, collected),
				[...seen, mod]
			);
