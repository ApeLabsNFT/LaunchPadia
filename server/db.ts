import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

let pool: pg.Pool | null = null;
let db: ReturnType<typeof drizzle> | null = null;
let dbConnected = false;

if (process.env.DATABASE_URL) {
  try {
    pool = new Pool({ connectionString: process.env.DATABASE_URL });
    db = drizzle(pool, { schema });
    dbConnected = true;
    console.log("Database pool initialized");
  } catch (err: any) {
    console.error("Failed to initialize database pool:", err.message);
    pool = null;
    db = null;
    dbConnected = false;
  }
} else {
  console.warn("DATABASE_URL not set. Database features will be unavailable.");
}

export async function checkDatabaseConnection(): Promise<boolean> {
  if (!pool) return false;
  try {
    const client = await pool.connect();
    client.release();
    return true;
  } catch {
    return false;
  }
}

export { pool, db, dbConnected };
