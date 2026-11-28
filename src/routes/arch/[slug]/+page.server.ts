import { getArch, getArchItem } from '#lib/content';
import type { Arch } from '#lib/content';

// Prerender every item in src/content/arch/ (slug = file name)
export const entries = async () => (await getArch()).map(({ slug }) => ({ slug }));

export const load = async ({ params }) => {
  const art = await getArchItem(params.slug);
  if (art) {
    // Remove the Component property for serialization
    const { Component, ...artData } = art;
    return { art: artData as Omit<Arch, 'Component'> };
  }
  return { art: null };
};
