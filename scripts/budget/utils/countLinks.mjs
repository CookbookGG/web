const LINK_PATTERN = /class=\\?"gl\\?"/g;

export const countLinks = (html) => (html.match(LINK_PATTERN) ?? []).length;
