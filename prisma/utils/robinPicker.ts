export function createRoundRobinPicker<T>(pool: T[]): (count: number) => T[] {
  let index = 0;
  return (count: number): T[] => {
    const picked: T[] = [];
    for (let i = 0; i < count; i++) {
      if (pool.length === 0) break;
      picked.push(pool[index % pool.length]);
      index++;
    }
    return picked;
  };
}

export function createPicker<T>(pool: T[]): () => T | undefined {
  const picker = createRoundRobinPicker(pool);
  return () => picker(1)[0];
}
