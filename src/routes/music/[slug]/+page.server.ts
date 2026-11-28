import { getMusic } from '#lib/content';

// Prerender every track in src/content/music/ (slug = file name)
export const entries = async () => (await getMusic()).map(({ slug }) => ({ slug }));
