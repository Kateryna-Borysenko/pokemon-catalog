export const formatNumber = (id: number) => `#${String(id).padStart(4, '0')}`;

/** Turns an API slug such as "mr-mime" into "Mr Mime". */
export const formatName = (slug: string) =>
  slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
