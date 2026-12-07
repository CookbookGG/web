export class AppendedPages {
	count = $state(0);

	snapshot = {
		capture: (): number => this.count,
		restore: (count: number): void => {
			this.count = count;
		}
	};
}
