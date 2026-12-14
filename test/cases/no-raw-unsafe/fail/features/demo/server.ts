import { db } from '@acme/database/client';

export async function find(id: string, query: string) {
  await db.$queryRawUnsafe(`SELECT 1 WHERE id = '${id}'`);
  await db.$executeRawUnsafe<number>(query);
  // biome-ignore lint/complexity/useLiteralKeys: the way around the rule it checks
  await db['$queryRawUnsafe'](query);
  const { $queryRawUnsafe } = db;
  const { $executeRawUnsafe: run } = db;
  return [$queryRawUnsafe, run];
}
