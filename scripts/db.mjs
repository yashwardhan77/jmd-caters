// Database setup for a Supabase project (development or live).
//
//   npm run db:status     which migrations have run
//   npm run db:migrate    run new files from supabase/migrations, in order
//   npm run db:seed       load starting content (only into an empty database)
//   npm run db:baseline   mark all migrations as already run (for a database
//                         that was set up by hand before this script existed)
//
// Uses SUPABASE_DB_URL from the env file. For the live project:
//   node --env-file=.env.production.local scripts/db.mjs migrate
import fs from "node:fs";
import path from "node:path";
import pg from "pg";

const command = process.argv[2];
const url = process.env.SUPABASE_DB_URL;
if (!url) {
  console.error("SUPABASE_DB_URL is not set. Add it to your env file (see .env.local.example).");
  process.exit(1);
}

const root = path.resolve(import.meta.dirname, "..");
const migrationsDir = path.join(root, "supabase", "migrations");
const files = fs.readdirSync(migrationsDir).filter((f) => f.endsWith(".sql")).sort();

const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
await client.connect();

try {
  // Kept outside "public" so it is never exposed through the Supabase Data API.
  await client.query(`
    create schema if not exists app_meta;
    create table if not exists app_meta.migrations (
      name text primary key,
      applied_at timestamptz not null default now()
    );`);
  const { rows } = await client.query("select name from app_meta.migrations");
  const applied = new Set(rows.map((r) => r.name));
  const pending = files.filter((f) => !applied.has(f));

  if (command === "status") {
    for (const f of files) console.log(`${applied.has(f) ? "applied " : "PENDING "} ${f}`);
  } else if (command === "migrate") {
    if (pending.length === 0) console.log("Database is up to date.");
    for (const f of pending) {
      const sql = fs.readFileSync(path.join(migrationsDir, f), "utf8");
      await client.query("begin");
      try {
        await client.query(sql);
        await client.query("insert into app_meta.migrations (name) values ($1)", [f]);
        await client.query("commit");
        console.log(`applied  ${f}`);
      } catch (e) {
        await client.query("rollback");
        throw new Error(`${f} failed: ${e.message}`);
      }
    }
  } else if (command === "seed") {
    if (pending.length) throw new Error("Run `npm run db:migrate` first.");
    const { rows: s } = await client.query("select count(*)::int as n from public.settings");
    if (s[0].n > 0) {
      console.log("Database already has content; seed skipped.");
    } else {
      await client.query("begin");
      await client.query(fs.readFileSync(path.join(root, "supabase", "seed.sql"), "utf8"));
      await client.query("commit");
      console.log("Starting content loaded.");
    }
  } else if (command === "baseline") {
    for (const f of pending) {
      await client.query("insert into app_meta.migrations (name) values ($1)", [f]);
      console.log(`marked   ${f}`);
    }
  } else {
    console.log("Usage: node scripts/db.mjs status | migrate | seed | baseline");
  }
} catch (e) {
  console.error("ERROR:", e.message);
  process.exitCode = 1;
} finally {
  await client.end();
}
