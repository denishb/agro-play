import 'server-only';
import fs from 'node:fs';
import path from 'node:path';
import { Pool } from 'pg';

const globalForPostgres = globalThis as typeof globalThis & { agroCapacitaPool?: Pool };

export function getDb() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error('Configure DATABASE_URL com a conexão PostgreSQL privada.');

  if (!globalForPostgres.agroCapacitaPool) {
    const caPath = path.join(process.cwd(), 'certificates', 'prod-ca-2021.crt');
    if (!fs.existsSync(caPath)) {
      throw new Error('Certificado CA do Supabase não encontrado.');
    }

    let hostname: string;
    try {
      hostname = new URL(connectionString).hostname;
    } catch {
      throw new Error('DATABASE_URL possui um formato inválido.');
    }

    globalForPostgres.agroCapacitaPool = new Pool({
      connectionString,
      ssl: {
        ca: fs.readFileSync(caPath),
        rejectUnauthorized: true,
        servername: hostname,
      },
      max: 5,
      keepAlive: true,
      connectionTimeoutMillis: 10_000,
      idleTimeoutMillis: 30_000,
    });
  }

  return globalForPostgres.agroCapacitaPool;
}
