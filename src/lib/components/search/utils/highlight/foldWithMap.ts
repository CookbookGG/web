import { foldText } from '$lib/utils/strings/foldText';

export type FoldedText = { folded: string; starts: number[]; ends: number[] };

type Piece = { folded: string; start: number; end: number };

const toPieces = (text: string): Piece[] =>
	Array.from(text).reduce<Piece[]>((pieces, char) => {
		const start = pieces.length === 0 ? 0 : pieces[pieces.length - 1].end;
		return [...pieces, { folded: foldText(char), start, end: start + char.length }];
	}, []);

const spread = (piece: Piece, pick: (piece: Piece) => number): number[] =>
	Array.from(piece.folded, () => pick(piece));

export const foldWithMap = (text: string): FoldedText => {
	const pieces = toPieces(text);
	return {
		folded: pieces.map((piece) => piece.folded).join(''),
		starts: pieces.flatMap((piece) => spread(piece, (p) => p.start)),
		ends: pieces.flatMap((piece) => spread(piece, (p) => p.end))
	};
};
