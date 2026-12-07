import { formatErrors, type ValidRepo, type ValidationResult } from '@cookbookgg/content-tools';

export const assertValid = (result: ValidationResult): ValidRepo => {
	if (!result.ok) throw new Error(formatErrors(result.errors));
	return result.repo;
};
