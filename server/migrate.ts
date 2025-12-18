import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import pg from "pg";

export async function runMigrations(): Promise<void> {
  if (!process.env.DATABASE_URL) {
    console.log("No DATABASE_URL set, skipping migrations");
    return;
  }

  const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
  const db = drizzle(pool);

  try {
    console.log("Running database migrations...");
    await migrate(db, { migrationsFolder: "./migrations" });
    console.log("Migrations completed successfully");
  } catch (error: any) {
    console.error("Migration error:", error.message);
    if (error.message.includes("already exists")) {
      console.log("Some migrations already applied, continuing...");
    } else {
      throw error;
    }
  } finally {
    await pool.end();
  }
}
