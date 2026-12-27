export const formatNumber = (id: number) => `#${String(id).padStart(4, '0')}`;

/** Turns an API slug such as "mr-mime" into "Mr Mime". */
export const formatName = (slug: string) =>
  slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

/** Keeps only letters and digits, so "Mr. Mime", "mr mime" and "mr-mime" are equal. */
export const toSearchKey = (text: string) =>
  text
    .normalize('NFD')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '');

/** Empty text matches every name; text without letters and digits, such as "!!!", none. */
export const matchesName = (name: string, text: string) => {
  const key = toSearchKey(text);
  return text === '' || (key !== '' && toSearchKey(name).includes(key));
};

/** Old game texts contain form feeds, soft hyphens and line breaks of the game screen. */
export const cleanText = (text: string) =>
  text
    .replace(/\u00ad\s*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
