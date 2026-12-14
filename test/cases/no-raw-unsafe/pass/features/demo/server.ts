import { db } from '@acme/database/client';

export type Db = { $queryRawUnsafe: (query: string) => Promise<unknown> };

export function find(id: string) {
  return db.$queryRaw`SELECT 1 WHERE id = ${id}`;
}
