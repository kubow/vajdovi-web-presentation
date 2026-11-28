import { getTexty } from '#lib/content';

// Prerender every text in src/content/text/ (slug = file name)
export const entries = async () => (await getTexty()).map(({ slug }) => ({ slug }));
