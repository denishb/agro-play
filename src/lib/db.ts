import 'server-only';
import { Pool } from 'pg';

const globalForPostgres = globalThis as typeof globalThis & { agroCapacitaPool?: Pool };

export function getDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('Configure DATABASE_URL com a conexão PostgreSQL privada.');

  if (!globalForPostgres.agroCapacitaPool) {
    const isSupabase = /(?:supabase\.com|supabase\.co)/i.test(connectionString);
    const normalizedConnectionString = connectionString
      .replace(/([?&])sslmode=[^&]*(&?)/i, '$1')
      .replace(/\?&/, '?')
      .replace(/[?&]$/, '');

    globalForPostgres.agroCapacitaPool = new Pool({
      connectionString: normalizedConnectionString,
      max: 5,
      ssl: isSupabase || connectionString.includes('sslmode=require')
        ? { rejectUnauthorized: false }
        : undefined,
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 30_000,
    });
  }

  return globalForPostgres.agroCapacitaPool;
}
