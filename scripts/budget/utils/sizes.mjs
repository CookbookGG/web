import { gzipSync } from 'node:zlib';

const BYTES_PER_KB = 1024;

export const gzipSize = (buffer) => gzipSync(buffer, { level: 9 }).length;

export const sumBy = (items, valueOf) => items.reduce((total, item) => total + valueOf(item), 0);

export const maxBy = (items, valueOf) =>
	items.reduce((max, item) => Math.max(max, valueOf(item)), 0);

export const toKb = (bytes) => bytes / BYTES_PER_KB;
