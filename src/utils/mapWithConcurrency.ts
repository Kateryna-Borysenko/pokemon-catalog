/**
 * Maps items with at most `limit` mappers running at once and keeps the input order.
 * After the first failure no new mapper starts; the error is rethrown once the
 * running mappers settle, so a retry never overlaps with leftovers.
 */
export async function mapWithConcurrency<T, R>(
  items: readonly T[],
  limit: number,
  mapper: (item: T) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  const errors: unknown[] = [];
  let nextIndex = 0;

  const runWorker = async () => {
    while (nextIndex < items.length && errors.length === 0) {
      const index = nextIndex++;
      try {
        results[index] = await mapper(items[index]);
      } catch (error) {
        errors.push(error);
      }
    }
  };

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, runWorker));

  if (errors.length > 0) throw errors[0];
  return results;
}
