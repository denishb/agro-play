import 'server-only';
import { Pool } from 'pg';

const globalForPostgres = globalThis as typeof globalThis & { agroCapacitaPool?: Pool };

export function getDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('Configure DATABASE_URL com a conexão PostgreSQL privada.');

  if (!globalForPostgres.agroCapacitaPool) {
    globalForPostgres.agroCapacitaPool = new Pool({
      connectionString,
      max: 5,
      ssl: false,
      keepAlive: true,
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 30_000,
    });
  }

  return globalForPostgres.agroCapacitaPool;
}
