const SHARED_REDIRECT = { src: '^/(.*)/$', status: 308, headers: { Location: '/$1' } };

const isPageRewrite = ({ src, dest }) => dest === `${src}/`;

const isSlashRedirectOf =
	(pagePaths) =>
	({ src, headers }) =>
		src === `${headers?.Location}/` && pagePaths.has(headers.Location);

const isFilesystemHandle = ({ handle }) => handle === 'filesystem';

export const collapseTrailingSlash = (routes) => {
	const pagePaths = new Set(routes.filter(isPageRewrite).map(({ src }) => src));
	const isSlashRedirect = isSlashRedirectOf(pagePaths);
	const kept = routes.filter((route) => !isPageRewrite(route) && !isSlashRedirect(route));
	const filesystemAt = kept.findIndex(isFilesystemHandle);
	return kept.toSpliced(filesystemAt, 0, SHARED_REDIRECT);
};
