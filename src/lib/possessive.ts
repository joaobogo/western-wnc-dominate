/** "Franklin's", but "Highlands'" and "Cashiers'" (SEO handoff 30 Nov 2026, bug 3). */
export const possessive = (name: string): string => (/s$/i.test(name) ? `${name}'` : `${name}'s`);
