/**
 * OURS: `main.ts` for the Polish demo (`data.pl.ts`). Run by `scripts/e2e-own.sh --demo`, on a
 * database of its own; the same refusals as `seed.ts` apply.
 */
import postgres from "postgres";
import { buildServer } from "../../src/server.ts";
import * as world from "./data.pl.ts";
import { SeedRefused, seedLocal } from "./seed.ts";

const url = process.env.DATABASE_ADMIN_URL;
if (!url) {
  console.error("DATABASE_ADMIN_URL is not set.");
  process.exit(1);
}

const admin = postgres(url, { max: 1, prepare: false, onnotice: () => {} });
let exitCode = 0;
try {
  const app = await buildServer();
  await app.ready();
  try {
    const s = await seedLocal(app, admin, [url, process.env.DATABASE_URL ?? url], { world });
    // The event cards were made just now; put them back, so the demo opens on a post.
    await admin`
      UPDATE posts SET created_at = now() - interval '12 hours', published_at = now() - interval '12 hours',
                       bumped_at = now() - interval '12 hours'
      WHERE event_id IS NOT NULL`;
    console.log(`Demo data ready: ${s.users} people, ${s.groups} groups, ${s.posts} posts.`);
  } finally {
    await app.close();
  }
} catch (error) {
  console.error(error instanceof SeedRefused ? `Nothing was changed. ${error.message}` : error);
  exitCode = 1;
} finally {
  await admin.end();
}
process.exit(exitCode);
