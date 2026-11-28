import { getArt } from '#lib/content';

// Prerender every artwork in src/content/art/ (slug = file name)
export const entries = async () => (await getArt()).map(({ slug }) => ({ slug }));
