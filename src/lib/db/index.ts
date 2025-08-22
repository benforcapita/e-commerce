import { drizzle } from 'drizzle-orm/node-postgres';
import { Client } from 'pg';
import * as schema from './schema';

const client = new Client({
  connectionString: import.meta.env.VITE_DATABASE_URL || 'postgresql://username:password@localhost:5432/ecommerce',
});

// Connect to the database
client.connect().catch(console.error);

export const db = drizzle(client, { schema });

export * from './schema';
