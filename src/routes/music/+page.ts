import { getMusic } from '#lib/content';

export const load = async () => {
  const items = (await getMusic()).map(({ Component, ...m }) => m);
  return { items };
};
