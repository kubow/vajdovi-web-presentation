import { getMusicItem } from '#lib/content';
import type { Music } from '#lib/content';

export const load = async ({ params }) => {
  const music = await getMusicItem(params.slug);
  return { music } satisfies { music: Music | null };
};
